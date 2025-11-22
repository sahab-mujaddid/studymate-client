import React from "react";
import { Link } from "react-router";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";
const PartnarProfile =() =>{
  const handleSubmit =(e)=>{
    e.preventDefault();
     const form=e.target;
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        const photo = form.photo.value;
        const subject = form.subject.value;
        const rating = form.rating.value;
        const studymode = form.studymode.value;
        const available = form.available.value;
        const location = form.location.value;
        const xp = form.xp.value;
        const data ={
          photo,
          name,
          email,
          subject,
           studymode,
          available,
          location,
          xp,
          rating,
          password,
         
        }
     console.log(data)
     axios.post('https://studymate-api-server-gamma.vercel.app/models',data)
     .then(res=>{
      console.log(res);
       form.reset();
       alert("Profile created successfully!");
            
     })
     .catch(error=>{
      console.log(error);
     })
    
  }
    return(
          <div> 
          <h1 className="text-center font-bold text-3xl bg-base-200">Create Your Study Profile</h1>
          <p className="text-center bg-base-200 p-4">A great profile helps you find the perfect study partners.Let's get started.</p>
          <div className="hero bg-base-200  ">
          <div className="card bg-base-100 w-full max-w-sm mb-4 shrink-0 shadow-2xl">
          <form onSubmit={handleSubmit} className="card-body">
           <label className="label">Photo Url</label>
          <input name="photo" type="text" className="input" placeholder="Photo Url" required />
          <fieldset className="fieldset">
            <label className="label">Name</label>
          <input name="name" type="text" className="input" placeholder="Name" required />
            <label className="label">Email</label>
          <input name="email" type="email" className="input" placeholder="Email" required />
           <label className="label">Subject</label>
          <input name="subject" type="text" className="input" placeholder="Subject" required />
            <label className="label">Study-Mode</label>
          <input name="studymode" type="text" className="input" placeholder="Study Mode" required />

           <label className="label">Availability Time</label>
          <input name="available" type="text" className="input" placeholder="Availability Time" required />
        
         <label className="label">Location</label>
          <input name="location" type="text" className="input" placeholder="Location" required />

 <label className="label">Experience Lavel</label>
          <input name="xp" type="text" className="input" placeholder="Experience Lavel" required />
           <label className="label">Rating</label>
          <input name="rating" type="text" className="input" placeholder="Rating" required />
          <label className="label">Password</label>
          <input name="password" type="password" className="input" placeholder="Password" required />
          <button type="submit" className="btn bg-blue-400 text-right mt-4">Create Profile</button>
        </fieldset>
      </form>
    </div>
  
</div>

            </div>
        
    )
}

export default PartnarProfile;