import React, { use } from "react";
import { Link } from "react-router";
import { AuthContex } from "../Provider/AuthProvider";
const Navbar = ()=>{
       const {user,logOut} = use (AuthContex);
    const handlelogout =()=>{
        logOut().then(() => {
            alert("Sign-out successful.")
  
}).catch((error) => {
  alert("error")
});
     
    }
    return(
       <div>
       <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
   
    
    <a className="btn btn-ghost text-xl">StudyMate</a>
  </div>
  <div className="navbar-center  lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><Link>Home</Link></li>
      <li><Link to={'/FindPartner'}>Find Partnar</Link></li>

      {
        user?<><li><Link to={'/PartnerProfile'}>Create Partner profile</Link></li>
      <li><Link to={'/Connection'}>My Connection</Link></li>
      
        </>
        :""
      }
      
     
    </ul>
  </div>
  <div className="navbar-end">
    <div className="mr-10">{user && user.email}</div>
   {
       user ? <ul><li ><Link className="btn text-white rounded-full bg-blue-400" onClick={handlelogout}>Logout</Link></li></ul> 
       :<ul><li><Link className="btn text-white bg-blue-400"  to={'/auth/Login'}>Login/Register</Link></li></ul>
        
      }
  </div>
</div>
       </div>
   
    );
};

export default Navbar;