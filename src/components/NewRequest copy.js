import React, { useContext, useEffect, useState } from "react";
import doctorContext from "../context/doctors/doctorContext";
import { Link } from "react-router-dom";
import LoadingDoctorItem from "./LoadingDoctorItem";

export default function BloodBank() {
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
  const authToken =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjcwMGViZWE3ZTE0MDJiNTE0YmUwNzlkIn0sImlhdCI6MTcyODExNDU2N30.3_5KSgvhVHStzB8CRUPf9xCqxUM4FwWS7AT6aL6MmF0";


  
  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const requestData = {
      name: userName,
      // phone: phone,
      blood_group: bloodGroup,
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/bloodRequest/create",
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
        console.log("Product created successfully:", result);
        
      } else {
        console.error("Error creating product:", response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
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
            className="rounded-3xl bg-gray-50 border border-gray-200 py-4 px-6"
            placeholder="Enter patient name"
          />
        </div>
        <div className="flex flex-col">
          <input
            type="text"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            className="rounded-3xl bg-gray-50 border border-gray-200 py-4 px-6"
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

      <button
        onClick={togglePopup}
        className="fixed bottom-10 right-10 bg-teal-500 text-white py-2 px-4 rounded-full"
      >
        Open Login
      </button>

      
      <div
        className={`fixed bottom-0 left-0 flex flex-col justify-end w-full bg-[#00000066] shadow-lg transition-transform duration-500 ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ height: "100vh" }} 
      >
        <div className="w-full bg-white rounded-t-3xl">
          <div className="flex items-center justify-center w-full my-3">
            <div className="flex bg-gray-300 w-16 h-2 rounded-full"></div>
          </div>
          <h2 className="text-center text-xl font-semibold mb-4">Login</h2>

          
          <form className="p-6">
          <div className="mb-4">
              <input
                type="text"
                id="userNameInput"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full rounded-3xl border border-gray-300 py-4 px-6 focus:outline-teal-200"
                placeholder="Enter your name"
              />
            </div>
            <div className="flex gap-2 w-full mb-4">
              <input
                type="number"
                value={phone}
                id="phoneInput"
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-3xl border border-gray-300 py-4 px-6 focus:outline-teal-200"
                placeholder="Enter your phone"
              />
              <input
                type="button"
                value="Send OTP"
                onClick={sendOTP}
                id="otpSendButton"
                className="rounded-3xl bg-teal-600 border border-gray-300 py-4 px-6 text-white"
                placeholder="Enter your phone"
              />
            </div>
            <div id="otpVerifyBox" className="hidden flex gap-2 w-full mb-4">
              <input
                type="number"
                id="otpInput"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full rounded-3xl border border-gray-300 py-4 px-6 focus:outline-teal-200"
                placeholder="Enter OTP"
              />
              <input
                type="button"
                value="Verify"
                onClick={verifyOTP}
                id="otpVerifyButton"
                className="rounded-3xl bg-teal-600 border border-gray-300 py-4 px-6 text-white"
                placeholder="Enter your phone"
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-3 rounded-full"
            >
              Login
            </button>
          </form>

          
          <button
            onClick={togglePopup}
            className="absolute top-4 right-4 text-gray-500"
          >
            <i className="fi fi-rr-cross text-xl"></i> 
          </button>
        </div>
      </div>
    </div>
  );
}
