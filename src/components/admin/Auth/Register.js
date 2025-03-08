import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register(props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const backendApiUrl = props.backendUrl;
  const navigate = useNavigate();

  const slide = async () => {
    const loginBtn = document.getElementById("login-btn");
    const registerBtn = document.getElementById("register-btn");
    const formsWrapper = document.querySelector(".forms-wrapper");
    const formContainerRight = document.getElementById("formContainerRight");

    // formsWrapper.classList.remove("slide-left");
    formsWrapper.classList.add("slide-left");
    formContainerRight.classList.remove("hidden");
  };

  const login = async () => {
    const nameInput = document.getElementById("nameInput");
    const phoneInput = document.getElementById("phoneInput");
    const passwordInput = document.getElementById("passwordInput");

    if (!name.length > 0) {
      nameInput.classList.add("border-red-500");
      nameInput.focus();
      return;
    } else {
      nameInput.classList.remove("border-red-500");
    }
    if (!phone.length > 10) {
      phoneInput.classList.add("border-red-500");
      phoneInput.focus();
      return;
    } else {
      phoneInput.classList.remove("border-red-500");
    }
    if (!password.length > 0) {
      passwordInput.classList.add("border-red-500");
      passwordInput.focus();
      return;
    } else {
      passwordInput.classList.remove("border-red-500");
    }

    const userData = {
      name: name,
      phone: phone,
      password: password,
    };
    console.log(userData);
    try {
      const response = await fetch(`${backendApiUrl}/api/auth/createUser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });
      // 558484
      if (response.ok) {
        const result = await response.json();
        console.log("Login success:", result);
        localStorage.setItem("authToken", result.authToken);
        slide();
        setTimeout(() => navigate("/admin/dashboard"), 3000);
      } else {
        console.error("Error loggin in", response);
      }
    } catch (error) {
      console.error("Internal Server Error:", error);
    }
  };
  return (
    <div className="form-wrapper flex items-center justify-center h-screen w-screen bg-gray-100 p-32">
      <div className="forms-wrapper flex w-full">
        <div className="form-container flex w-full">
          <div className="flex flex-col items-center w-2/3 p-20">
            <div className="absolute top-24 left-20 flex w-28 h-28 rounded-full blur-3xl bg-teal-300"></div>
            <div className="absolute top-1/2 left-1/2 flex w-20 h-20 rounded-full blur-3xl bg-blue-300"></div>
            <div className="flex items-center w-full">
              <img src="/assets/img/auth/login2.png" className="h-64" alt="" />
            </div>
            <div className="flex items-center w-full my-2">
              <h1 className="text-5xl font-bold">
                Secure signup <br></br>for quick access.
              </h1>
            </div>
            <div className="flex items-center w-full mt-2">
              <h1 className="text-sm text-gray-700 font-medium">
                If you already have an account, you can{" "}
                <Link
                  className="text-teal-600 hover:underline"
                  to="/admin/login"
                >
                  Login here!
                </Link>
              </h1>
            </div>
          </div>
          <div className="flex flex-col w-1/3 rounded-2xl p-5">
            <div className="header flex flex-col items-center justify-center w-full mb-8">
              <div className="logo">
                <div className="flex bg-[#10786c] p-2 rounded-2xl shadow-lg shadow-teal-100">
                  <img
                    src="/assets/img/logo_bg_colored.png"
                    className="h-16 rounded-xl"
                    alt=""
                  />
                </div>
              </div>
              {/* <h1 className="text-2xl font-semibold mt-4 text-teal-600">
              Welcome back
            </h1>
            <span>Enter you credentials to login to your account.</span> */}
            </div>
            <div className="flex flex-col items-center w-full">
              <div className="relative flex w-full mb-4">
                <i className="fi fi-rr-user absolute left-4 top-4 text-gray-400"></i>
                <input
                  id="nameInput"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Hospital Name"
                  className="w-full bg-green-50 border border-gray-200 rounded-xl px-5 py-3 pl-10 hover:border-teal-600 focus:outline-teal-600"
                />
              </div>
              <div className="relative flex w-full mb-4">
                <i className="fi fi-rr-phone-call absolute left-4 top-4 text-gray-400"></i>
                <input
                  id="phoneInput"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone"
                  className="w-full bg-green-50 border border-gray-200 rounded-xl px-5 py-3 pl-10 hover:border-teal-600 focus:outline-teal-600"
                />
              </div>
              <div className="relative flex w-full">
                <i className="fi fi-rr-lock absolute left-4 top-4 text-gray-400"></i>
                <input
                  id="passwordInput"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-green-50 border border-gray-200 rounded-xl px-5 py-3 pl-10 hover:border-teal-600 focus:outline-teal-600"
                />
              </div>
              <div className="flex items-center justify-end w-full mt-2">
                {/* <span className="font-medium text-sm text-gray-500">
                Recover Password?
              </span> */}
              </div>
              <div className="flex w-full mt-4">
                <button
                  onClick={login}
                  className="w-full bg-teal-600 text-white border rounded-xl px-5 py-3 hover:bg-teal-500"
                >
                  Sign Up
                </button>
              </div>
            </div>
            <div className="flex relative mt-10">
              <div className="flex items-center justify-between relative bg-gray-300 h-[1px] w-full">
                <div className="flex  items-center justify-center absolute -top-3 w-full left-0">
                  <span className="bg-gray-100 px-3 text-gray-400">
                    or continue with
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-around mt-10">
              <div className="flex h-16 w-16 bg-white rounded-xl shadow-md shadow-gray-200 p-4 cursor-pointer">
                <img
                  src="https://banner2.cleanpng.com/20190228/qby/kisspng-google-logo-google-account-g-suite-google-images-g-icon-archives-search-png-1713904157115.webp"
                  alt=""
                />
              </div>
              <div className="flex h-16 w-16 bg-white rounded-xl shadow-md shadow-gray-200 p-4 cursor-pointer">
                <img src="/assets/img/brands/x.png" alt="" />
              </div>
              <div className="flex h-16 w-16 bg-white rounded-xl shadow-md shadow-gray-200 p-4 cursor-pointer">
                <img src="/assets/img/brands/fb.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div
          id="formContainerRight"
          className="form-container pl-16 flex items-center justify-center absolute left-[138%] hidden w-screen h-full"
        >
          <div className="flex flex-col justify-center items-center gap-2 p-4">
            <div className="flex bg-[#10786c] p-2 rounded-xl">
              <img
                src="/assets/img/logo_bg_colored.png"
                className="h-28 rounded-xl"
                alt=""
              />
            </div>
            <div className="flex flex-col justify-center items-center -mt-1">
              <span className="text-[23px] font-bold text-[#10786c]">
                CareConnect
              </span>
              <span className="text-[10px] px-2 bg-[#10786c] rounded-md  text-gray-200">
                Your Health Network, Just a Click Away
              </span>
            </div>
          </div>
          <div className="absolute bottom-0 p-5 flex flex-col items-center justify-center">
            <div className="loading-wave absolute bottom-5">
              <div className="loading-bar"></div>
              <div className="loading-bar"></div>
              <div className="loading-bar"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
