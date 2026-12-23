
import App from "./App";
import UserModule from "./user/userapp";
import CompanyModule from "./company/companyapp";
import Consent from "./consent";

const MainModule = () =>{

    if (window.location.pathname === "/oauth/consent") return <Consent/>;

    if(localStorage.getItem("userid") == null){
        return(
            <App/>
        )
    }else{
        if(localStorage.getItem("usertype")==="USER"){
            return(
                <UserModule/>
            )
        }else{
            return(
                <CompanyModule/>
            )
        }
    }
}

export default MainModule;