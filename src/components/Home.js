import React, { useContext, useEffect } from "react";
import doctorContext from "../context/doctors/doctorContext";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import HomeDoctorGrid from "./HomeDoctorGrid";
import LoadingDoctorItem from "./LoadingDoctorItem";
import LoadingHomeDoctorItem from "./LoadingHomeDoctorItem";
import Sos from "./admin/components/Sos";


export default function Home(props) {
  const context = useContext(doctorContext);
  const { doctors, fetchDoctors, loading } = context;

  useEffect(() => {
    
    fetchDoctors();
  }, []);
  return (
    <>
      <div className="App w-screen h-[calc(100vh-80px)] overflow-y-auto overflow-x-hidden">
        <div className="w-full flex justify-between items-center px-5 mt-5 gap-10 text-slate-800">
          <h1 className="text-xl font-semibold text-left">
            Find your desire care solution
          </h1>
          <div className="flex items-center justify-center">
            <i className="fi fi-rr-bell text-xl"></i>
          </div>
        </div>
        <div className="flex px-5 mt-3 w-full relative">
          <i className="fi fi-rr-search absolute ml-4 top-3 text-gray-400"></i>
          <input
            type="search"
            className="bg-gray-100 border border-gray-200 rounded-full w-full h-10 pl-10 outline-none text-xs pr-5"
            placeholder="Search doctors, drugs, articles..."
          />
        </div>


        <div className="grid grid-cols-4 px-5 mt-5 justify-between">
          <Link
            to="/appointments"
            className="flex flex-col items-center justify-center gap-2 hover:bg-teal-100 rounded-xl"
          >
            <i className="fi fi-rr-calendar-day text-2xl text-teal-600"></i>
            <span className="text-xs text-gray-400">Appointment</span>
          </Link>
          <Link
            to="/bloodBanks"
            className="text-nowrap flex flex-col items-center justify-center gap-2 hover:bg-teal-100 rounded-xl"
          >
            <i className="fi fi-rr-blood-test-tube text-2xl text-teal-600"></i>
            <span className="text-xs text-gray-400">Blood Bank</span>
          </Link>
          <Link
            to="/beds"
            className="flex flex-col items-center justify-center gap-2 hover:bg-teal-100 rounded-xl"
          >
            <i className="fi fi-rr-procedures text-2xl text-teal-600"></i>
            <span className="text-xs text-gray-400">Beds</span>
          </Link>
          <Link
            to="/profile"
            className="flex flex-col items-center justify-center gap-2 hover:bg-teal-100 rounded-xl"
          >
            <i className="fi fi-rr-user text-2xl text-teal-600"></i>
            <span className="text-xs text-gray-400">Profile</span>
          </Link>
        </div>


        <div className="flex px-5 mt-5">
          <div
            style={{
              backgroundImage: "url(/cover-bg.png)",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "right",
            }}
            className="flex rounded-xl w-full h-36"
          >
            <div className="flex flex-col items-start justify-between p-4">
              <span className="text-lg font-semibold text-left text-gray-700">
                Early protection for your family health
              </span>
              <button className="bg-teal-600 rounded-full py-1 px-4 text-white text-sm">
                Learn more
              </button>
            </div>
            <div className="flex w-20 h-full">
              {/* <div className="flex"></div> */}
              {/* <img className="w-20" src="/doctor-cover3.png"/> */}
            </div>
          </div>
        </div>


        <div className="px-5 mt-6 w-screen">
          <div className="flex items-center justify-between w-full">
            <span className="font-semibold">Top Doctors</span>
            <span className="text-teal-500 text-sm">View all</span>
          </div>
          <div className="flex gap-3 mt-4 overflow-x-auto w-full">
            {/* Column 1 */}
            {loading && <LoadingHomeDoctorItem />}
            {doctors.map((doctor) => (
              <HomeDoctorGrid key={doctor._id} doctor={doctor} />
            ))}
          </div>
        </div>
      </div>
      <Sos backendUrl={props.backendUrl} authToken={props.authToken} />
      <Navbar />
    </>
  );
}
