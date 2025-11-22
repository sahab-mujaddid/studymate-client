import React from "react";
import { useLoaderData } from "react-router";
import { Link } from "react-router";
const Home = ()=>{
  const Data=useLoaderData().slice(0,3);
    return(
       <div>
      <div className="hero bg-base-200 ">
  <div className="hero-content w-full flex-col p-12 items-center  justify-between lg:flex-row-reverse">
    <img
      src="https://i.ibb.co.com/hFxXQB55/Stock-Cake-Study-Group-Session-1763564168.jpg"
      className="max-w-sm  rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">Ace Your Exam, <br /> Together</h1>
      <p className="py-6">
       Connect with dedicated study partners and acheive your academic goals.
      </p>
      <button className="btn text-white bg-blue-400">Find Your Best Partner Now</button>
    </div>
  </div>
</div>
        
        
        <div className="text-center ">
               <h1 className="font-bold text-3xl p-12">Get Started in 3 Simple Steps</h1>
            <div className="flex pb-16 gap-4">
 <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src="https://i.ibb.co.com/DgRc3Vy4/add-contact.png"
      alt="Shoes"
      className="rounded-xl w-32 h-32" />
  </figure>
  <div className="card-body items-center text-center ">
    <h2 className="card-title font-bold">Create Profile</h2>
    <p>Sign up and build your profile. Tell other about your courses,strengths,and study habits.</p>
    <div className="card-actions">
      
    </div>
  </div>
</div>
<div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src="https://i.ibb.co.com/zH8kZxsG/Pngtree-vector-find-icon-3788097.png"
      alt="Shoes"
      className="rounded-xl w-32 h-32" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title font-bold">Find Matches</h2>
    <p>Use our smart search to find partners in the same courses or with complementory skills.</p>
    <div className="card-actions">
      
    </div>
  </div>
</div>
<div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src="https://i.ibb.co.com/b9gyz52/pngegg.png"
      alt="Shoes"
      className="rounded-xl w-32 h-32" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title font-bold">Connect & Collaborates</h2>
    <p>connect with your matches,schedules study sessions and start collaborating for success.</p>
    <div className="card-actions">

    </div>
  </div>
</div>
        </div>
            </div>
         
             <div className="text-center pb-16 bg-base-200 ">
               <h1 className="font-bold text-3xl p-12">Meet Our Top-Rated Partners</h1>
              <div className="flex gap-4 ">
  {Data.map(singledata => (
    <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={singledata.photo}
      
      className="w-32 h-32 rounded-full" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{singledata.name}</h2>
   <h2>{singledata.subject}</h2>
   <h2>Rating: {singledata.rating}</h2>
    <div className="card-actions">
     <Link to={`/ShowDetails/${singledata?._id?.toString()}`}><a className="text-blue-400">View Profile</a></Link> 
     
    </div>
  </div>
</div>
))}
 


        </div>
            </div>
         
       </div>
   
    );
};

export default Home;