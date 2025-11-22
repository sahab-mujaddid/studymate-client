import React from "react";

import { useLoaderData, useParams } from "react-router";
const ShowDetails =()=>{
    const { _id } = useParams();         
  const data = useLoaderData();     
  const singleData = data.find(sm => sm._id === _id);
  const {photo,name,subject,studymode,available,location,xp,rating} =singleData;
  console.log(_id);

  

  const handleBook = () => {
    alert("success");
  };
    return (
        <div className="flex justify-center items-center p-8">
            
            <div className="card bg-base-100 w-180 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={photo}
      alt="Shoes"
      className="rounded-xl w-96" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title text-2xl">{name}</h2>
    <div>Subject: {subject}</div>
    <div>StudyMode: {studymode}</div>
    <div>Available: {available}</div>
    <div>Location: {location}</div>
    <div>Experence: {xp}</div>
    <div>Rating: {rating}</div>
    <div className="card-actions">
      <button className="btn text-white bg-blue-400 w-full ">Connect</button>
    </div>
  </div>
</div>
</div>
    );
};

export default ShowDetails;