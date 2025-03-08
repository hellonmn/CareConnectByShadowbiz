import React, { useContext, useEffect } from "react";
import doctorContext from "../context/doctors/doctorContext";
import { Link } from "react-router-dom";
import DoctorItem from "./DoctorItem";
import LoadingDoctorItem from "./LoadingDoctorItem";

export default function Appointment() {
  const context = useContext(doctorContext);
  const { doctors, fetchDoctors, loading } = context;

  useEffect(() => {
    
    fetchDoctors();
  }, []);
  return (
    <div className="p-4 min-h-screen">
      <div className="fixed bg-white top-0 left-0 p-4 w-full flex justify-between items-center text-lg font-semibold mb-4">
        <Link to="/" className="flex gap-3 items-center">
          <div className="flex items-start justify-center">
            <i className="fi fi-rr-angle-left text-sm"></i>
          </div>
          <span className="text-sm">Select Doctor for Appointment</span>
        </Link>
        <div className="flex gap-2">
          <i className="fi fi-bs-menu-dots-vertical text-sm"></i>
        </div>
      </div>

      <div className="mt-12">
        {loading && <LoadingDoctorItem />}
        {doctors.map((doctor) => (
          <DoctorItem key={doctor._id} doctor={doctor} />
        ))}
      </div>

    </div>
  );
}
