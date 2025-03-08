import React, { useContext, useEffect, useState } from "react";
import doctorContext from "../context/doctors/doctorContext";
import { Link } from "react-router-dom";
import LoadingDoctorItem from "./LoadingDoctorItem";
import SuccessPopup from "./SuccessPopup";


export default function BloodBank(props) {
  const context = useContext(doctorContext);
  const { doctors, fetchDoctors, loading } = context;

  const [userName, setUserName] = useState("");
  const [patientName, setUserPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [password, setPassword] = useState("");
  const [phoneVerificationStatus, setPhoneVerificationStatus] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const authToken = localStorage.getItem('authToken');
  const backendApiUrl = props.backendUrl;

  const handleSuccessPopupVisibility = () => {
    setShowSuccess(true);
    
    
    setTimeout(() => setShowSuccess(false), 3000);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const requestData = {
      patient_name: patientName,
      blood_group: bloodGroup,
    };

    try {
      const response = await fetch(
        `${backendApiUrl}/api/bloodRequest/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "auth-token": authToken,
          },
          body: JSON.stringify(requestData), 
        }
      );

      if (response.ok) {
        const result = await response.json();
        console.log("Blood request created successfully");
        handleSuccessPopupVisibility();
        
      } else {
        console.error("Error creating request");
      }
    } catch (error) {
      console.error("Error");
    }
  };

  return (
    <div className="p-4 min-h-screen">
      <div className="fixed bg-white top-0 left-0 p-4 w-full flex justify-between items-center text-lg font-semibold mb-4">
        <Link to="/bloodBanks" className="flex gap-3 items-center">
          <div className="flex items-start justify-center">
            <i className="fi fi-rr-angle-left text-sm"></i>
          </div>
          <span className="text-sm">Enter blood requirements</span>
        </Link>
        <div className="flex gap-2">
          <i className="fi fi-bs-menu-dots-vertical text-sm"></i>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        id="requestForm"
        className="flex flex-col gap-3 mt-12"
      >
        <div className="flex flex-col">
          <input
            type="text"
            value={patientName}
            onChange={(e) => setUserPatientName(e.target.value)}
            className="rounded-3xl bg-gray-50 border border-gray-200 py-4 px-6 focus:outline-teal-600"
            placeholder="Enter patient name"
          />
        </div>
        <div className="flex flex-col">
          <input
            type="text"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            className="rounded-3xl bg-gray-50 border border-gray-200 py-4 px-6 focus:outline-teal-600"
            placeholder="Enter blood group type"
          />
        </div>
        {/* <div className="flex flex-col">
          <select className="rounded-3xl bg-gray-50 border border-gray-200 py-4 px-6 text-gray-400">
            <option value="0" selected disabled>Select required blood group type</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div> */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 w-full py-4 text-white font-semibold rounded-full bg-teal-500"
        >
          <span>Submit</span>
        </button>
      </form>
      <SuccessPopup show={showSuccess} message="Blood request created successfully" onClose={() => setShowSuccess(false)} />

    </div>
  );
}
