import React, { useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import doctorContext from "../context/doctors/doctorContext";
import DoctorState from "../context/doctors/DoctorState";
import { useLocation } from "react-router-dom";

export default function Navbar(props) {
  const a = useContext(doctorContext);
  let location = useLocation();
  useEffect(() => {
    
  });

  return (
    <>
      
      <div className="fixed bottom-0 left-0 h-[80px] border-t px-8 bg-white w-full flex justify-between items-center">
        <div className="">
          <Link
            to="/"
            className={`flex ${location.pathname === "" || "/profile" ? "bg-teal-100" : ""
              } rounded-full px-4 py-1`}
          >
            <lord-icon
              src="https://cdn.lordicon.com/cnpvyndp.json"
              trigger="hover"
              colors="primary:#199a8e"
              style={{ width: "30px", height: "30px" }}
            ></lord-icon>
          </Link>
        </div>
        <div className="">
          <Link
            to="/chats"
            className={`flex ${location.pathname === "/chats" ? "bg-teal-100" : ""
              } rounded-full px-4 py-1`}
          >
            <lord-icon
              src="https://cdn.lordicon.com/fdxqrdfe.json"
              trigger="hover"
              colors="primary:#199a8e"
              style={{ width: "30px", height: "30px" }}
            ></lord-icon>
          </Link>
        </div>
        <div className="flex">
          <Link
            to="/bookedAppointments"
            className={`flex ${location.pathname === "/bookedAppointments" ? "bg-teal-100" : ""
              } rounded-full px-4 py-1`}
          >
            <lord-icon
              src="https://cdn.lordicon.com/abfverha.json"
              trigger="hover"
              colors="primary:#199a8e"
              style={{ width: "30px", height: "30px" }}
            ></lord-icon>
          </Link>
        </div>
      </div>
    </>

  );
}
