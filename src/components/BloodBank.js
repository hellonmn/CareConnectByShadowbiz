import React, { useContext, useEffect, useState } from "react";
import doctorContext from "../context/doctors/doctorContext";
import { Link } from "react-router-dom";
import BloodRequestItem from "./BloodRequestItem";
import LoadingDoctorItem from "./LoadingDoctorItem";

export default function BloodBank() {
  const context = useContext(doctorContext);
  const { bloodRequests, setBloodRequests, fetchBloodRequests, loading } = context;
  const [requestUrl, setRequestUrl] = useState("/newRequest");

  useEffect(() => {
    if(localStorage.getItem('authToken')){
      setRequestUrl("/newRequest") 
    }else{
      setRequestUrl("/login") 
    }
    fetchBloodRequests()
  }, []);
  return (
    <div className="p-4 min-h-screen">
      <div className="fixed bg-white top-0 left-0 p-4 w-full flex justify-between items-center text-lg font-semibold mb-4">
        <Link to="/" className="flex gap-3 items-center">
          <div className="flex items-start justify-center">
            <i className="fi fi-rr-angle-left text-sm"></i>
          </div>
          <span className="text-sm">Track your blood enquiries</span>
        </Link>
        <div className="flex gap-2">
          <i className="fi fi-bs-menu-dots-vertical text-sm"></i>
        </div>
      </div>

      <div className="flex flex-col mt-4">
        {loading && <LoadingDoctorItem />}
        {bloodRequests.map((bloodRequest) => (
          <BloodRequestItem key={bloodRequest._id} bloodRequest={bloodRequest} />
        ))}
      </div>
      <div className="fixed flex justify-end items-center bottom-0 p-5 w-full left-0 z-20">
        <Link to={requestUrl} className="flex items-center justify-center gap-2 w-12 h-12 text-white font-semibold rounded-2xl bg-teal-500 shadow-xl">
          <i className="fi fi-rr-plus"></i>
        </Link>
      </div>
    </div>
    
  );
}
