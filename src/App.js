import logo from "./logo.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import React, { useContext, useEffect, useState } from 'react'
import doctorContext from './context/doctors/doctorContext'
import DoctorState from './context/doctors/DoctorState';
import Home from "./components/Home";
import AppointmentBooked from "./components/AppointmentBooked";

// Admin Components
import AdminHome from "./components/admin/Home";
import Appointments from "./components/admin/Appointments/Index.js";
import BloodRequests from "./components/admin/BloodRequests/Index.js";
import Patients from "./components/admin/Patients/Index.js";
import PatientEdit from "./components/admin/Patients/Edit.js";
import Settings from "./components/admin/Settings/Index.js";
import DoctorBook from "./components/admin/DoctorBook.js";
import DoctorEdit from "./components/admin/Doctor/Edit.js";
import DoctorIndex from "./components/admin/Doctor/Index.js";
import AdminLogin from "./components/admin/Auth/Login.js";
import AdminRegister from "./components/admin/Auth/Register.js";


import DoctorDetails from "./components/DoctorDetails";
import Chats from "./components/Chats";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Appointment from "./components/Appointment";
import Login from "./components/Login";
import BloodBank from "./components/BloodBank";
import NewRequest from "./components/NewRequest";
import OtpVerification from "./components/OtpVerification";
import Profile from "./components/Profile.js";
import Beds from "./components/Beds.js";
import Create from "./components/admin/Doctor/Create.js";
import SosRequests from "./components/admin/SOS/SosRequests.js";
import LocationFetcher from "./components/LocationFetcher.js";

function App() {
  const authToken = localStorage.getItem('authToken');
  // const backendUrl = "https://eternal-viper-hardly.ngrok-free.app";
  const backendUrl = `${process.env.REACT_APP_BACKEND_URL}`;
  return (
    <BrowserRouter>
      <DoctorState>
        <Routes>
          {/* Admin */}
          <Route path="/location" element={<LocationFetcher isRedirected="yes" backendUrl={backendUrl} authToken={authToken}/>}/>
          <Route path="/admin" element={<AdminHome isRedirected="yes" backendUrl={backendUrl} authToken={authToken}/>}/>
          <Route path="/admin/dashboard" element={<AdminHome backendUrl={backendUrl} authToken={authToken}/>} />
          <Route path="/admin/doctors/create" element={<Create backendUrl={backendUrl} authToken={authToken}/>} />
          <Route path="/admin/sosrequests" element={<SosRequests backendUrl={backendUrl} authToken={authToken}/>} />
          <Route path="/admin/doctors" element={<DoctorIndex backendUrl={backendUrl} authToken={authToken}/>} />
          <Route path="/admin/appointments" element={<Appointments backendUrl={backendUrl} />}/>
          <Route path="/admin/bloodRequests" element={<BloodRequests backendUrl={backendUrl} />}/>
          <Route path="/admin/patients" element={<Patients backendUrl={backendUrl} />}/>
          <Route path="/admin/patients/edit/:id" element={<PatientEdit backendUrl={backendUrl} />}/>
          <Route path="/admin/settings" element={<Settings backendUrl={backendUrl} />}/>
          <Route path="/admin/doctors/:id" element={<DoctorBook backendUrl={backendUrl} authToken={authToken}/>} />
          <Route path="/admin/doctors/edit/:doctorId" element={<DoctorEdit backendUrl={backendUrl} authToken={authToken}/>} />
          <Route path="/admin/settings" element={<div>Settings</div>} />
          <Route path="/admin/reports" element={<div>Reports</div>} />

          {/* Admin Auth */}
          <Route path="/admin/login" element={<AdminLogin backendUrl={backendUrl} authToken={authToken}/>}/>
          <Route path="/admin/register" element={<AdminRegister backendUrl={backendUrl} authToken={authToken}/>}/>

          {/* User */}
          <Route path="/" element={<Home backendUrl={backendUrl} authToken={authToken} />}/>
          <Route path="/bookedAppointments" element={<AppointmentBooked backendUrl={backendUrl} />}/>
          <Route path="/profile" element={<Profile backendUrl={backendUrl} />}/>
          <Route path="/chats" element={<Chats backendUrl={backendUrl} />}/>
          <Route path="/appointments" element={<Appointment backendUrl={backendUrl} />}/>
          <Route path="/beds" element={<Beds backendUrl={backendUrl} />}/>
          <Route path="/doctordetails/:id" element={<DoctorDetails backendUrl={backendUrl} />}/>
          <Route path="/bloodBanks" element={<BloodBank backendUrl={backendUrl} />}/>
          <Route path="/login" element={<Login backendUrl={backendUrl} />}/>
          <Route path="/newRequest" element={<NewRequest backendUrl={backendUrl} />}/>
          <Route path="/otpVerification" element={<OtpVerification backendUrl={backendUrl} />}/>
        </Routes>
      </DoctorState>
    </BrowserRouter>
  );
}

export default App;
