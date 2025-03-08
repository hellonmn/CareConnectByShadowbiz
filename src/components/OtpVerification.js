import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function OtpVerification() {
  const [otp, setOtp] = useState(new Array(4).fill(''));

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    
    
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  return (
    <div className="flex flex-col items-center h-screen">
      
      
      <div className="fixed bg-white top-0 left-0 p-4 w-full flex justify-between items-center text-lg font-semibold mb-4">
        <Link to="/newRequest" className="flex gap-3 items-center">
          <div className="flex items-start justify-center">
            <i className="fi fi-rr-angle-left text-sm"></i>
          </div>
          <span className="text-sm">Verify OTP</span>
        </Link>
        <div className="flex gap-2">
          <i className="fi fi-bs-menu-dots-vertical text-sm"></i>
        </div>
      </div>
      <div className="space h-28 w-full"></div>
      
      
      <div className="otpBox">
        <div className="header flex flex-col items-center justify-center mt-16">
          <img src="/assets/img/login_pg_1.png" alt="" className="h-48 mr-10" />
          <h1 className="text-center text-2xl font-bold text-gray-700">Enter OTP</h1>
          <span className="text-center mt-1">We sent you a 6-digit code</span>
        </div>

        
        
        <div className="otpInputs flex justify-between gap-2 mt-5">
          {otp.map((data, index) => {
            return (
              <input
                key={index}
                type="number"
                maxLength="1"
                className="w-14 h-14 text-center text-xl font-semibold bg-teal-100 border border-teal-100 text-teal-500 rounded-xl focus:outline-none focus:bg-teal-600 focus:text-white"
                value={data}
                onChange={(e) => handleChange(e.target, index)}
                onFocus={(e) => e.target.select()}
              />
            );
          })}
        </div>

        
        
        <div className="absolute bottom-5 left-0 flex w-full px-5">
          <button className="rounded-2xl bg-teal-500 border text-lg font-semibold py-3 px-6 text-white w-full">
            Verify OTP
          </button>
        </div>
      </div>
    </div>
  );
}
