import React from "react";
import { useLoaderData } from "react-router";
import { Link } from "react-router";
const FindPartner = ()=>{
  const Data=useLoaderData();
    return(
       <div>
        <div className="p-6"><h1 className="font-bold text-3xl">Find Your study Partner</h1><br />
       <p className="mt-0">Browse profiles to find the perfect match for your study goals.</p>  </div>
        <div className="w-full text-right bg-white pb-3 ">
            <div>
                  <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" required placeholder="Search" />
</label>
            </div>
          </div>
 <div className="grid grid-cols-4 gap-8">
         {Data.map(singledata => (
          
         
<div className="card bg-base-100 w-50 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={singledata.photo}
      className="w-32 h-32 rounded-full" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{singledata.name}</h2>
   <h2 className="text-blue-400">Subject: {singledata.subject}</h2>
   <h2 className="text-blue-400">Availabe: {singledata.available}</h2>
   <h2 className="text-blue-400">Rating: {singledata.rating}</h2>
    <div className="card-actions">
       <Link to={`/ShowDetails/${singledata?._id?.toString()}`}><a className="text-white bg-blue-400 btn">View Profile</a></Link> 
     
    </div>
  </div>
</div>

))}
 </div>
       </div>
   
    );
};

export default FindPartner;