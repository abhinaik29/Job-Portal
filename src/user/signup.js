import { useState } from "react";
import { Link } from "react-router-dom";
import { signup } from "../api";

const CreateAccount = () =>{
    let[userinfo , Setinfo] = useState({});

    const pickValue = (obj) =>{
        userinfo[obj.target.name] = obj.target.value;
        Setinfo(userinfo);
    }

    // const Save = (frmobj)=>{
    //     frmobj.preventDefault(); //used to stop the default action
    //     let url = "http://localhost:1234/userapi";
    //     let postdata = {
    //         headers:{'Content-Type':'application/json'},
    //         method:"post",
    //         body:JSON.stringify(userinfo)
    //     }
    //     fetch(url,postdata)
    //     .then(response=>response.json())
    //     .then(info=>{
    //         alert(userinfo.fname+ "- Register Sucessfully !");
    //         frmobj.target.reset(); // to clear current form data
    //     })
    // }

    const Save = (frmobj) => {
    frmobj.preventDefault();
    signup(userinfo).then(() => {
        alert(userinfo.fname + "- Register Sucessfully !");
        frmobj.target.reset();
    });
};

    return(
        <div className="container mt-4">
            <div className="row">
                <div className="col-xl-3"></div>
                <div className="col-xl-6">
                    <form onSubmit={Save}>
                        <div className="card">
                            <div className="card-header"> 
                                <i className="fa fa-user-plus"></i> Create Account <Link to="/login" className="float-end"> Already have Account ? </Link>
                            </div>
                            <div className="card-body">

                                <div className="row mb-3">
                                <div className="col-xl-3">
                                    <label>Profile Type</label>
                                </div>
                                <div className="col-xl-9">
                                    <select className="form-select" name="type" onChange={pickValue}>
                                        <option>Choose</option>
                                        <option>COMPANY</option>
                                        <option>USER</option>    
                                    </select>       
                                </div>
                                </div>

                                <div className="row mb-3">
                                <div className="col-xl-6">
                                        <label>Full Name</label>
                                        <input type="text" className="form-control" name="fname" onChange={pickValue} />
                                    </div>
                                    <div className="col-xl-6">
                                        <label>Mobile No.</label>
                                        <input type="number" className="form-control" name="mobile" onChange={pickValue} />
                                    </div>
                                </div>

                                <div className="row mb-3">
                                <div className="col-xl-6">
                                        <label>Email Id</label>
                                        <input type="email" className="form-control" name="email" onChange={pickValue} />
                                    </div>
                                    <div className="col-xl-6">
                                        <label>Password</label>
                                        <input type="password" className="form-control" name="password" onChange={pickValue}/>
                                    </div>
                                </div>
                                
                                <div className="row mb-3">
                                <div className="col-xl-6">
                                        <label>Date of Birth</label>
                                        <input type="date" className="form-control" name="dob" onChange={pickValue}/>
                                    </div>
                                    <div className="col-xl-6">
                                        <label>Education</label>
                                        <input type="text" className="form-control" name="education" onChange={pickValue}/>
                                    </div>
                                </div>
                            
                                <div className="row mb-3">
                                <div className="col-xl-6">
                                        <label>State Name</label>
                                        <input type="text" className="form-control" name="state" onChange={pickValue} />
                                    </div>
                                    <div className="col-xl-6">
                                        <label>City Name</label>
                                        <input type="text" className="form-control" name="city" onChange={pickValue}/>
                                    </div>
                                </div>

                                
                                <div className="row mb-3">
                                <div className="col-xl-12">
                                        <label>Full Address</label>
                                        <textarea className="form-control" name="addrress" onChange={pickValue}></textarea>
                                    </div>
                                </div>

                            </div>
                            <div className="card-footer text-center">
                                <button  type="submit" className="btn btn-primary me-2"> Submit</button>
                                <button type="reset" className="btn btn-warning"> Clear</button>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="col-xl-3"></div>
            </div>
        </div>
    )
}

export default CreateAccount;