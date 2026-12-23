import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_KEY
);

const JOB = "id, jobtitle:title, exp:exp_years, city, salary, jd:description, skills, companyid:company_id, companyname:company_name";
const PERSON = "fname:full_name, email, mobile, dob, education, state, city, addrress:address, type:role";

const run = async (query) => {
  const { data, error } = await query;
  if (error) {
    console.error(error);
    throw new Error(error.message);
  }
  return data;
};
const me = () => localStorage.getItem("userid");
const details = (u) => ({
  full_name: u.fname, mobile: u.mobile, dob: u.dob || null, education: u.education,
  state: u.state, city: u.city, address: u.addrress,
});

export async function signup(u) {
  const { error } = await supabase.auth.signUp({
    email: u.email, password: u.password,
    options: { data: { role: u.type, full_name: u.fname } },
  });
  if (error) { alert(error.message); throw error; }
  const { data } = await supabase.auth.getUser();
  await run(supabase.from("profiles").update(details(u)).eq("id", data.user.id));
  await supabase.auth.signOut({ scope: "local" });
}

export async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return null;
  const p = await run(supabase.from("profiles").select(PERSON).eq("id", data.user.id).single());
  return { ...p, id: data.user.id };
}

export const getProfile = () => run(supabase.from("profiles").select(PERSON).eq("id", me()).single());

export async function updateProfile(u) {
  await run(supabase.from("profiles").update(details(u)).eq("id", me()));
  if (u.password) {
    const { error } = await supabase.auth.updateUser({ password: u.password });
    if (error) alert(error.message);
  }
}

export const openJobs = () => run(supabase.from("jobs").select(JOB).eq("status", "open"));
export const myJobs = () => run(supabase.from("jobs").select(JOB).eq("company_id", me()));
export const deleteJob = (id) => run(supabase.from("jobs").delete().eq("id", id));
export const postJob = (j) => run(supabase.from("jobs").insert({
  title: j.jobtitle, exp_years: parseInt(j.exp, 10) || 0, city: j.city,
  salary: parseInt(j.salary, 10) || null, description: j.jd, skills: j.skills, status: "open",
}));

export async function apply(jobId) {
  const { error } = await supabase.from("applications").insert({ job_id: jobId });
  if (error) alert(error.code === "23505" ? "You already applied for this job" : error.message);
  else alert("Applied Successfully ! ");
}
export const myApplications = () => run(supabase.from("applications").select("id").eq("user_id", me()));
export const companyApplications = () => run(supabase.from("applications").select("id"));
export async function applicants(jobId) {
  const rows = await run(supabase.from("applications").select(`profiles(${PERSON})`).eq("job_id", jobId));
  return rows.map((r) => r.profiles);
}
