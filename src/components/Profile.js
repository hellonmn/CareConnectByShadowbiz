import React, { useState } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Profile() {
  const [showMedicalRecords, setShowMedicalRecords] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  const userData = {
    name: "Adamya Jain",
    phone: "7073197237",
    bloodGroup: "A+",
    gender: "Male",
    dob: new Date("2025-03-12").toLocaleDateString(),
    smoking: true,
    alcohol: true,
    allergies: ["wqewqe", "qewqe", "qwewqe", "qweqwe"],
    medications: ["sadsad", "dsadasd", "dsadasd"],
    chronicDiseases: ["dsadsad", "dasdsad", "dsadasd", "dasdasd"],
    labReports: [],
    doctorVisits: [],
    emergencyContacts: []
  };

  const toggleMedicalRecords = () => {
    setShowMedicalRecords(!showMedicalRecords);
  };

  const renderTabContent = () => {
    switch(activeTab) {
      case "personal":
        return (
          <>
            <div className="mb-4">
              <h3 className="text-base font-semibold text-gray-700 mb-2">Personal Information</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Blood Group</p>
                  <p className="text-base font-medium">{userData.bloodGroup}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Gender</p>
                  <p className="text-base font-medium">{userData.gender}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Date of Birth</p>
                  <p className="text-base font-medium">{userData.dob}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="text-base font-medium">{userData.phone}</p>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <h3 className="text-base font-semibold text-gray-700 mb-2">Habits</h3>
              <div className="flex gap-3">
                <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-1 flex-1">
                  <i className={`fi fi-${userData.smoking ? 'ss' : 'rr'}-smoking text-${userData.smoking ? 'red' : 'gray'}-500 text-lg`}></i>
                  <p className="text-sm font-medium">{userData.smoking ? 'Smoker' : 'Non-Smoker'}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-1 flex-1">
                  <i className={`fi fi-${userData.alcohol ? 'ss' : 'rr'}-glass text-${userData.alcohol ? 'amber' : 'gray'}-500 text-lg`}></i>
                  <p className="text-sm font-medium">{userData.alcohol ? 'Drinks Alcohol' : 'No Alcohol'}</p>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <h3 className="text-base font-semibold text-gray-700 mb-2">Allergies</h3>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex flex-wrap gap-2">
                  {userData.allergies.map((allergy, index) => (
                    <span key={index} className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">
                      {allergy}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <h3 className="text-base font-semibold text-gray-700 mb-2">Current Medications</h3>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex flex-wrap gap-2">
                  {userData.medications.map((medication, index) => (
                    <span key={index} className="px-2 py-1 bg-teal-100 text-teal-700 rounded-full text-xs">
                      {medication}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <h3 className="text-base font-semibold text-gray-700 mb-2">Chronic Diseases</h3>
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex flex-wrap gap-2">
                  {userData.chronicDiseases.map((disease, index) => (
                    <span key={index} className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs">
                      {disease}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        );
      case "reports":
        return (
          <div className="py-2">
            <h3 className="text-base font-semibold text-gray-700 mb-3">Lab Reports</h3>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <p className="text-gray-500 text-sm">No lab reports available</p>
              <button className="mt-2 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium">
                Add Lab Report
              </button>
            </div>
          </div>
        );
      case "visits":
        return (
          <div className="py-2">
            <h3 className="text-base font-semibold text-gray-700 mb-3">Doctor Visits</h3>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <p className="text-gray-500 text-sm">No doctor visits recorded</p>
              <button className="mt-2 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium">
                Add Doctor Visit
              </button>
            </div>
          </div>
        );
      case "emergency":
        return (
          <div className="py-2">
            <h3 className="text-base font-semibold text-gray-700 mb-3">Emergency Contacts</h3>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <p className="text-gray-500 text-sm">No emergency contacts added</p>
              <button className="mt-2 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium">
                Add Emergency Contact
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="bg-teal-500 w-full min-h-screen overflow-hidden relative">
        <div className="p-4 sm:p-6 w-full flex justify-between items-center text-lg font-semibold mb-2">
          <Link to="/" className="flex gap-2 items-center">
            <div className="flex items-start justify-center text-white">
              <i className="fi fi-rr-angle-left text-sm"></i>
            </div>
          </Link>
          <div className="flex gap-2">
            <i className="fi fi-bs-menu-dots-vertical text-sm text-white"></i>
          </div>
        </div>
        <div className="flex flex-col w-full items-center justify-center">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gray-50">
            <i className="fi fi-rr-user text-5xl text-gray-300"></i>
          </div>
          <div className="flex">
            <span className="mt-2 text-xl font-bold text-white">
              {userData.name}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 w-full items-center justify-center mt-6">
          <div className="relative flex border-r border-r-gray-50 h-10">
            <div className="flex flex-col items-center justify-center absolute h-16 w-full -top-3">
              <i className="fi fi-ss-anatomical-heart text-2xl text-gray-300"></i>
              <span className="text-xs text-gray-200">Heart rate</span>
              <span className="text-lg font-bold text-gray-200">215bpm</span>
            </div>
          </div>
          <div className="relative flex border-r border-r-gray-50 h-10">
            <div className="flex flex-col items-center justify-center absolute h-16 w-full -top-3">
              <i className="fi fi-ss-flame text-2xl text-gray-300"></i>
              <span className="text-xs text-gray-200">Calories</span>
              <span className="text-lg font-bold text-gray-200">756cal</span>
            </div>
          </div>
          <div className="relative flex h-10">
            <div className="flex flex-col items-center justify-center absolute h-16 w-full -top-3">
              <i className="fi fi-ss-gym text-2xl text-gray-300"></i>
              <span className="text-xs text-gray-200">Weight</span>
              <span className="text-lg font-bold text-gray-200">109lbs</span>
            </div>
          </div>
        </div>
        <div className="flex w-full pb-16 bg-white mt-8 rounded-t-3xl">
          <div className="flex flex-col p-4 w-full">
            <div 
              className="flex justify-between w-full py-4 border-b border-b-gray-300 cursor-pointer"
              onClick={toggleMedicalRecords}
            >
              <div className="flex w-full items-center gap-2">
                <i className="fi fi-rr-file-medical-alt h-10 w-10 bg-cyan-50 text-teal-600 text-xl rounded-full flex items-center justify-center"></i>
                <span className="font-semibold text-lg">Medical Records</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fi fi-rr-angle-right text-lg"></i>
              </div>
            </div>
            
            <div className="flex justify-between w-full py-4 border-b border-b-gray-300">
              <div className="flex w-full items-center gap-2">
                <i className="fi fi-rr-heart h-10 w-10 bg-cyan-50 text-teal-600 text-xl rounded-full flex items-center justify-center"></i>
                <span className="font-semibold text-lg">My Saved</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fi fi-rr-angle-right text-lg"></i>
              </div>
            </div>
            <div className="flex justify-between w-full py-4 border-b border-b-gray-300">
              <div className="flex w-full items-center gap-2">
                <i className="fi fi-rr-document h-10 w-10 bg-cyan-50 text-teal-600 text-xl rounded-full flex items-center justify-center"></i>
                <span className="font-semibold text-lg">Appointment</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fi fi-rr-angle-right text-lg"></i>
              </div>
            </div>
            <div className="flex justify-between w-full py-4 border-b border-b-gray-300">
              <div className="flex w-full items-center gap-2">
                <i className="fi fi-rr-wallet h-10 w-10 bg-cyan-50 text-teal-600 text-xl rounded-full flex items-center justify-center"></i>
                <span className="font-semibold text-lg">Payment Method</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fi fi-rr-angle-right text-lg"></i>
              </div>
            </div>
            <div className="flex justify-between w-full py-4 border-b border-b-gray-300">
              <div className="flex w-full items-center gap-2">
                <i className="fi fi-rr-comment h-10 w-10 bg-cyan-50 text-teal-600 text-xl rounded-full flex items-center justify-center"></i>
                <span className="font-semibold text-lg">FAQs</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fi fi-rr-angle-right text-lg"></i>
              </div>
            </div>
            <div className="flex justify-between w-full py-4">
              <div className="flex w-full items-center gap-2">
                <i className="fi fi-rr-octagon-exclamation h-10 w-10 bg-red-50 text-red-500 text-xl rounded-full flex items-center justify-center"></i>
                <span className="font-semibold text-lg">Logout</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fi fi-rr-angle-right text-lg"></i>
              </div>
            </div>
          </div>
        </div>
        
        <AnimatePresence>
          {showMedicalRecords && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 bg-black z-10"
                onClick={toggleMedicalRecords}
              />
              
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl z-20 max-h-[85vh] overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
                  <h2 className="text-lg font-bold text-gray-800">Medical Records</h2>
                  <button 
                    onClick={toggleMedicalRecords}
                    className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-100"
                  >
                    <i className="fi fi-rr-cross text-gray-600"></i>
                  </button>
                </div>
                
                <div className="flex border-b border-gray-200 bg-white sticky top-12 z-10">
                  <button 
                    className={`flex-1 py-2 text-sm font-medium ${activeTab === 'personal' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('personal')}
                  >
                    Personal
                  </button>
                  <button 
                    className={`flex-1 py-2 text-sm font-medium ${activeTab === 'reports' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('reports')}
                  >
                    Lab Reports
                  </button>
                  <button 
                    className={`flex-1 py-2 text-sm font-medium ${activeTab === 'visits' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('visits')}
                  >
                    Visits
                  </button>
                  <button 
                    className={`flex-1 py-2 text-sm font-medium ${activeTab === 'emergency' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('emergency')}
                  >
                    Emergency
                  </button>
                </div>
                
                <div className="p-4 overflow-y-auto pb-16" style={{ maxHeight: "calc(85vh - 110px)" }}>
                  {renderTabContent()}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
      <Navbar />
    </>
  );
}