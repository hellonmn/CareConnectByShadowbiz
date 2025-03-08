import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Sidebar() {
  const location = useLocation(); // Get the current location

  // Helper function to determine if the link is active
  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-white text-gray-800 min-h-screen">
      <div className="flex items-center gap-2 p-4">
        <div className="flex bg-[#10786c] p-2 rounded-xl">
          <img src="/assets/img/logo_bg_colored.png" className="h-8 rounded-xl" alt="" />
        </div>
        <div className="flex flex-col justify-center -mt-1">
          <span className="text-[26px] font-bold text-[#10786c]">CareConnect</span>
          <span className="text-xs font-bold text-gray-700">Your Digital Health Partner</span>
        </div>
      </div>
      <nav className="flex flex-col gap-2 mt-10 p-2">
        {/* Dashboard Link */}
        <Link
          to="/admin/dashboard"
          className={`flex items-center gap-2 p-2 rounded-xl transition duration-200 ${
            isActive("/admin/dashboard")
              ? "bg-teal-600 text-white"
              : "hover:bg-teal-700 text-gray-900 hover:text-white"
          }`}
        >
          <i
            style={{ boxShadow: "0px 0px 20px #00000029" }}
            className="fi fi-rr-home h-9 w-9 bg-white text-teal-600 rounded-xl"
          ></i>
          <span className="font-semibold">Dashboard</span>
        </Link>

        {/* SOS Request Link */}
        <Link
          to="/admin/sosrequests"
          className={`flex items-center gap-2 p-2 rounded-xl transition duration-200 ${
            isActive("/admin/sosrequests")
              ? "bg-teal-600 text-white"
              : "hover:bg-teal-700 text-gray-900 hover:text-white"
          }`}
        >
          <i 
          style={{ boxShadow: "0px 0px 20px #00000029" }}
          className="fi fi-rr-triangle-warning h-9 w-9 bg-white text-teal-600 rounded-xl"></i>
          <span className="font-semibold">SOS Requests</span>
        </Link>

        {/* Doctors Link */}
        <Link
          to="/admin/doctors"
          className={`flex items-center gap-2 p-2 rounded-xl transition duration-200 ${
            isActive("/admin/doctors")
              ? "bg-teal-600 text-white"
              : "hover:bg-teal-700 text-gray-900 hover:text-white"
          }`}
        >
          <i 
          style={{ boxShadow: "0px 0px 20px #00000029" }}
          className="fi fi-rr-user-md h-9 w-9 bg-white text-teal-600 rounded-xl"></i>
          <span className="font-semibold">Doctors</span>
        </Link>

        {/* Doctors Link */}
        <Link
          to="/admin/appointments"
          className={`flex items-center gap-2 p-2 rounded-xl transition duration-200 ${
            isActive("/admin/appointments")
              ? "bg-teal-600 text-white"
              : "hover:bg-teal-700 text-gray-900 hover:text-white"
          }`}
        >
          <i 
          style={{ boxShadow: "0px 0px 20px #00000029" }}
          className="fi fi-rr-memo-circle-check h-9 w-9 bg-white text-teal-600 rounded-xl"></i>
          <span className="font-semibold">Appointments</span>
        </Link>

        {/* Doctors Link */}
        <Link
          to="/admin/bloodRequests"
          className={`flex items-center gap-2 p-2 rounded-xl transition duration-200 ${
            isActive("/admin/bloodRequests")
              ? "bg-teal-600 text-white"
              : "hover:bg-teal-700 text-gray-900 hover:text-white"
          }`}
        >
          <i 
          style={{ boxShadow: "0px 0px 20px #00000029" }}
          className="fi fi-rr-memo-circle-check h-9 w-9 bg-white text-teal-600 rounded-xl"></i>
          <span className="font-semibold">Blood Requests</span>
        </Link>

        {/* Doctors Link */}
        <Link
          to="/admin/patients"
          className={`flex items-center gap-2 p-2 rounded-xl transition duration-200 ${
            isActive("/admin/patients")
              ? "bg-teal-600 text-white"
              : "hover:bg-teal-700 text-gray-900 hover:text-white"
          }`}
        >
          <i 
          style={{ boxShadow: "0px 0px 20px #00000029" }}
          className="fi fi-rr-users-alt h-9 w-9 bg-white text-teal-600 rounded-xl"></i>
          <span className="font-semibold">Patients</span>
        </Link>
        {/* Doctors Link */}
        {/* <Link
          to="/admin/availableBeds"
          className={`flex items-center gap-2 p-2 rounded-xl transition duration-200 ${
            isActive("/admin/availableBeds")
              ? "bg-teal-600 text-white"
              : "hover:bg-teal-700 text-gray-900 hover:text-white"
          }`}
        >
          <i 
          style={{ boxShadow: "0px 0px 20px #00000029" }}
          className="fi fi-rr-procedures h-9 w-9 bg-white text-teal-600 rounded-xl"></i>
          <span className="font-semibold">Available Beds</span>
        </Link> */}

        {/* Settings Link */}
        <Link
          to="/admin/settings"
          className={`flex items-center gap-2 p-2 rounded-xl transition duration-200 ${
            isActive("/admin/settings")
              ? "bg-teal-600 text-white"
              : "hover:bg-teal-700 text-gray-900 hover:text-white"
          }`}
        >
          <i
            style={{ boxShadow: "0px 0px 20px #00000029" }}
            className="fi fi-rr-settings h-9 w-9 bg-white text-teal-600 rounded-xl"
          ></i>
          <span className="font-semibold">Settings</span>
        </Link>
      </nav>
    </div>
  );
}
