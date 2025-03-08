import React, { useEffect, useContext } from "react";
import doctorContext from "../../../context/doctors/doctorContext";
import Header from "../layouts/Header";
import Sidebar from "../layouts/Sidebar";
import DoctorItem from "../components/DoctorItem";

export default function Index() {
  const context = useContext(doctorContext);
  const { doctors, fetchDoctors, loading } = context;

  useEffect(() => {
    // Fetch doctors on component mount
    fetchDoctors();
  }, []);

  return (
    <>
      <div className="flex flex-col pl-64 h-screen bg-gray-200">
        {/* Sidebar */}
        <Sidebar />
        <div className="flex flex-col">
          <Header title="Doctors" isButton="true" createBtnLink="/admin/doctors/create" />

          {/* Main Content */}
          <div className="flex-1 p-6">
            <div className="mx-auto flex flex-col gap-2 bg-white p-6 rounded-xl">
              {doctors.map((doctor) => (
                <DoctorItem key={doctor._id} doctor={doctor} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
