import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login(props) {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(new Array(4).fill(""));
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneVerificationStatus, setPhoneVerificationStatus] = useState(false);
  const [loading, setLoading] = useState(false);
  const backendApiUrl = props.backendUrl;

  const togglePopup = () => {
    setIsOpen(!isOpen);
  };

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Move to next input box
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  const setSession = async () =>{
    localStorage.setItem('authToken', "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjcxMTY5NTdjM2QyZTlmZGNmNGQyMjc0In0sImlhdCI6MTcyOTE5NjYzOX0.ObQfr99UqGqCx-uJ2-aaf9m1Ql6IQVf39PM-Hl_1gyY");
  }
  const sendOTP = async () => {
    const otpSendButton = document.getElementById("otpSendButton");
    const phoneInputBox = document.getElementById("phoneInputBox");
    const nameInputBox = document.getElementById("nameInputBox");
    const nameInput = document.getElementById("nameInput");
    const phoneInput = document.getElementById("phoneInput");

    if (!userName.length > 0) {
      nameInputBox.classList.add("border-red-500");
      nameInput.focus();
      return;
    } else {
      nameInputBox.classList.remove("border-red-500");
    }
    if (phone.length !== 10) {
      phoneInputBox.classList.add("border-red-500");
      phoneInput.focus();
      return;
    } else {
      phoneInputBox.classList.remove("border-red-500");
    }
    try {
      setLoading(true);
      const response = await fetch(
        `https://2factor.in/API/V1/a1c305d2-8c57-11ef-8b17-0200cd936042/SMS/${phone}/AUTOGEN3/123`,
        {
          method: "GET",
        }
      );
      // 558484
      if (response.ok) {
        const result = await response.json();
        console.log("OTP sent successfully:", result.Status);
        if (result.Status === "Success") {
          togglePopup();
          setLoading(false);
          otpSendButton.classList.add("hidden");
          phoneInputBox.classList.add("border-green-500");
        }
        // Reset form or show success message here
      } else {
        console.error("Error sending OTP", response.statusText);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    const otpInputs = document.querySelectorAll(".otpInput");
    const otpVerifyButton = document.getElementById("otpVerifyButton");

    if (otp.length !== 4) {
      otpInputs.forEach((otpInput) => {
        otpInput.classList.add("border-red-500");
      });
      return;
    }
    const userData = {
      name: userName,
      userOtp: otp.join(""),
      phone: phone,
    };
    console.log(userData);
    try {
      setLoading(true);
      const response = await fetch(
        `${backendApiUrl}/api/auth/loginbyPhone`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        }
      );
      // console.log("sent");

      if (response.ok) {
        const result = await response.json();
        if (result.status === "success") {
          setLoading(false);
          otpVerifyButton.classList.add("hidden");
          console.log("OTP verified successfully");
          otpInputs.forEach((otpInput) => {
            otpInput.classList.add("border-green-500");
          });
          setPhoneVerificationStatus(true);
          localStorage.setItem('authToken', result.authToken);
          navigate('/newRequest');
        }
      } else {
        setLoading(false);
        otpInputs.forEach((otpInput) => {
          otpInput.classList.add("border-red-500");
        });
        const errorData = await response.json();
        console.error("Server Error:", errorData.errors || errorData.message); 
      }
    } catch (error) {
      setLoading(false);
      console.error("Error:", error);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center h-screen overflow-hidden">
        <div id="phoneVerificationMain" className="flex flex-col h-full w-full">
          <div className="fixed bg-white top-0 left-0 p-4 w-full flex justify-between items-center text-lg font-semibold mb-4">
            <Link to="/bloodBanks" className="flex gap-3 items-center">
              <div className="flex items-start justify-center">
                <i className="fi fi-rr-angle-left text-sm"></i>
              </div>
              <span className="text-sm">Login to your account</span>
            </Link>
            <div className="flex gap-2">
              <i className="fi fi-bs-menu-dots-vertical text-sm"></i>
            </div>
          </div>
          <div className="space h-16 w-full"></div>
          <div className="phoneInputBox">
            <div className="header flex flex-col items-center justify-center mt-16">
              <img src="/assets/img/login_pg_4.png" alt="" className="h-48" />
              <h1 className="text-center text-2xl font-bold text-gray-700">
                Login to your account
              </h1>
              <span className="text-center mt-1">
                We will send you a confirmation code
              </span>
            </div>
            <div className="formBox flex flex-col gap-3 mt-10 w-full px-5">
              <div
                id="nameInputBox"
                className="flex items-center w-full px-2 border rounded-xl bg-gray-50"
              >
                <i className="fi fi-rr-user ml-2 text-lg text-gray-400"></i>
                <input
                  id="nameInput"
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full py-4 px-3 rounded-xl hover:outline-none border-transparent bg-transparent focus:outline-none"
                  placeholder="Enter your name"
                />
              </div>
              <div
                id="phoneInputBox"
                className="flex items-center w-full px-2 border bg-gray-50 rounded-xl"
              >
                <i className="fi fi-rr-phone-call ml-2 text-lg text-gray-400"></i>
                <input
                  id="phoneInput"
                  type="number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full py-4 px-3 rounded-xl hover:outline-none border-transparent bg-transparent focus:outline-none"
                  placeholder="Enter phone number"
                />
              </div>
            </div>
          </div>

          <div className="absolute bottom-5 left-0 flex w-full px-5">
            <button
              id="otpSendButton"
              onClick={sendOTP}
              disabled={loading}
              className="flex items-center justify-center text-center rounded-2xl bg-teal-500 border text-lg font-semibold py-3 px-6 text-white w-full"
            >
              {loading ? <div className="loader"></div> : "Send OTP"}
            </button>
          </div>
        </div>
      </div>
      <div
        className={`fixed bottom-0 left-0 flex flex-col items-center w-full h-screen bg-white transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ height: "100vh" }}
      >
        
        <div className="fixed bg-white top-0 left-0 p-4 w-full flex justify-between items-center text-lg font-semibold mb-4">
          <button onClick={togglePopup} className="flex gap-3 items-center">
            <div className="flex items-start justify-center">
              <i className="fi fi-rr-angle-left text-sm"></i>
            </div>
            <span className="text-sm">Verify OTP</span>
          </button>
          <div className="flex gap-2">
            <i className="fi fi-bs-menu-dots-vertical text-sm"></i>
          </div>
        </div>
        <div className="space h-28 w-full"></div>
        <div className="otpBox">
          <div className="header flex flex-col items-center justify-center mt-16">
            <img src="/assets/img/login_pg_3.png" alt="" className="h-48" />
            <h1 className="text-center text-2xl font-bold text-gray-700">
              Enter OTP
            </h1>
            <span className="text-center mt-1">
              We sent you a 4-digit code to{" "}
              <span className="text-teal-600 font-bold">+91{phone}</span>
            </span>
          </div>

          <div className="otpInputs flex justify-between gap-2 mt-5">
            {otp.map((data, index) => {
              return (
                <input
                  key={index}
                  type="number"
                  maxLength="1"
                  className="otpInput w-14 h-14 text-center text-xl font-semibold bg-gray-100 border text-teal-500 rounded-xl focus:outline-none focus:bg-teal-600 focus:text-white"
                  value={data}
                  onChange={(e) => handleChange(e.target, index)}
                  onFocus={(e) => e.target.select()}
                />
              );
            })}
          </div>


          <div className="absolute bottom-5 left-0 flex w-full px-5">
            <button
              disabled={loading}
              id="otpVerifyButton"
              onClick={verifyOTP}
              className="flex items-center justify-center rounded-2xl bg-teal-500 border text-lg font-semibold py-3 px-6 text-white w-full"
            >
              {loading ? <div className="loader"></div> : "Verify OTP"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
