import { useEffect, useState } from "react";
import { supabase } from "./api";

const id = new URLSearchParams(window.location.search).get("authorization_id");
const go = (data) => data?.redirect_url && window.location.assign(data.redirect_url);

const Consent = () => {
    const [app, setApp] = useState(null);
    const [needLogin, setNeedLogin] = useState(false);
    const [message, setMessage] = useState("");

    const askLogin = async (text) => {
        await supabase.auth.signOut({ scope: "local" });
        setApp(null);
        setNeedLogin(true);
        setMessage(text);
    };

    const load = async () => {
        const { data: s } = await supabase.auth.getSession();
        if (!s.session) return askLogin("");
        const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(id);
        if (error) return askLogin("Please log in. (" + error.message + ")");
        if (data.redirect_url) return go(data);
        setNeedLogin(false);
        setApp(`${data.client.name} (account: ${s.session.user.email})`);
    };
    useEffect(() => { load(); }, []);

    const login = async (e) => {
        e.preventDefault();
        const { email, password } = e.target;
        const { error } = await supabase.auth.signInWithPassword({ email: email.value, password: password.value });
        if (error) return setMessage(error.message);
        setMessage("");
        load();
    };

    const decide = async (yes) => {
        const fn = yes ? "approveAuthorization" : "denyAuthorization";
        const { data, error } = await supabase.auth.oauth[fn](id);
        if (error) return askLogin("Please log in again. (" + error.message + ")");
        go(data);
    };

    return (
        <div className="container mt-4 text-center" style={{ maxWidth: 420 }}>
            <p className="text-danger">{message}</p>
            {needLogin && (
                <form onSubmit={login}>
                    <input className="form-control mb-2" type="email" name="email" placeholder="Email" />
                    <input className="form-control mb-2" type="password" name="password" placeholder="Password" />
                    <button className="btn btn-primary">Login</button>
                </form>
            )}
            {app && (
                <>
                    <h4>Allow {app}?</h4>
                    <button className="btn btn-primary me-2" onClick={() => decide(true)}>Allow</button>
                    <button className="btn btn-secondary me-2" onClick={() => decide(false)}>Deny</button>
                    <button className="btn btn-link" onClick={() => askLogin("")}>Use another account</button>
                </>
            )}
        </div>
    );
};

export default Consent;