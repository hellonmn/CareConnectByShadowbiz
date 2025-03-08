import React, { useEffect, useContext, useState } from "react";
import doctorContext from "../../../context/doctors/doctorContext";
import Header from "../layouts/Header";
import Sidebar from "../layouts/Sidebar";
import DoctorItem from "../components/DoctorItem";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

export default function Index(props) {
  const context = useContext(doctorContext);
  const { appointmentsHp, fetchAppointmentsForHospital, loading } = context;

  const [selectedAppointment, setSelectedAppointment] = useState([]);
  const [activeId, setActiveId] = useState();
  const backendApiUrl = props.backendUrl

  const handleCheckboxChange = (doctorId) => {
    if (selectedAppointment.includes(doctorId)) {
      setSelectedAppointment(
        selectedAppointment.filter((id) => id !== doctorId)
      );
    } else {
      setSelectedAppointment([...selectedAppointment, doctorId]);
    }
  };

  // Handle select all checkbox
  const handleSelectAll = (isChecked) => {
    if (isChecked) {
      // Select all doctors
      setSelectedAppointment(
        appointmentsHp.map((appointmentHp) => appointmentHp._id)
      );
    } else {
      // Deselect all doctors
      setSelectedAppointment([]);
    }
  };

  useEffect(() => {
    // Fetch doctors on component mount
    fetchAppointmentsForHospital();
  }, []);

  const modalOpen = async () => {
    const modalContainer = document.getElementById("modalContainer");

    modalContainer.classList.remove("hidden");
    modalContainer.style.opacity = 1;
  };

  const modalClose = () => {
    const modalContainer = document.getElementById("modalContainer");

    modalContainer.classList.add("hidden");
    modalContainer.style.opacity = 0;
  };

  const confirmAction = async() =>{
    try {
      console.log("Deleting appointment...");
  
      let url = `${backendApiUrl}/api/appointments/confirm/${activeId}`;
      let response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("authToken"), //using tokens for authentication
        },
      });
  
      if (!response.ok) {
        throw new Error("Failed to confrim the appointment");
      }
  
      const result = await response.json();
      console.log(result);
  
      
      console.log("Appointment confirmed successfully");
      fetchAppointmentsForHospital();
    } catch (error) {
      console.error("Error confirming appointment: ", error);
    }
    modalClose();
  }

  const declineAction = async() =>{
    try {
      console.log("Deleting appointment...");
  
      let url = `${backendApiUrl}/api/appointments/delete/${activeId}`;
      let response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("authToken"), //using tokens for authentication
        },
      });
  
      if (!response.ok) {
        throw new Error("Failed to delete the appointment");
      }
  
      const result = await response.json();
      console.log(result);
  
      
      console.log("Appointment deleted successfully");
      fetchAppointmentsForHospital();
    } catch (error) {
      console.error("Error deleting appointment: ", error);
    }
    modalClose();
  }

  return (
    <>
      <div className="flex flex-col pl-64 h-screen bg-white">
        {/* Sidebar */}
        <Sidebar />
        <div className="flex flex-col">
          <div className="flex p-5 h-28">
            <div className="flex items-center justify-between gap-1 bg-white h-20 px-5 w-full rounded-xl">
              <div className="flex flex-col gap-1">
                {/* Breadcrumb */}
                <nav
                  className="justify-between px-4 py-3 text-gray-700 border border-gray-200 rounded-lg sm:flex sm:px-5 bg-gray-50"
                  aria-label="Breadcrumb"
                >
                  <ol className="inline-flex items-center mb-3 space-x-1 md:space-x-2 rtl:space-x-reverse sm:mb-0">
                    <li>
                      <div className="flex items-center">
                        <Link
                          to="/admin/dashboard/"
                          className="ms-1 text-sm font-medium text-gray-700 hover:text-teal-600 md:ms-2 "
                        >
                          Home
                        </Link>
                      </div>
                    </li>
                    <li aria-current="page">
                      <div className="flex items-center">
                        <svg
                          className="rtl:rotate-180 w-3 h-3 mx-1 text-gray-400"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 6 10"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="m1 9 4-4-4-4"
                          />
                        </svg>
                        <a
                          href="#"
                          className="ms-1 text-sm font-medium text-teal-600 md:ms-2 "
                        >
                          Appointments
                        </a>
                      </div>
                    </li>
                  </ol>
                </nav>
              </div>
              <div className="flex relative"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 -mt-6 h-full">
            <div className="flex flex-col bg-gray-100 w-full h-[calc(100vh-136px)] overflow-auto rounded-xl p-5">
              <div className="relative overflow-x-auto sm:rounded-lg bg-white border">
                <div className="header h-16 flex justify-between items-center px-5 border-b">
                  <div className="flex">
                    <span className="text-lg ml-4 text-gray-800 font-semibold">
                      All Appointments
                    </span>
                  </div>
                  <div className="flex">
                    {selectedAppointment.length > 0 && (
                      <button className="bg-red-50 border border-red-200 hover:bg-red-500 hover:text-white text-red-500 px-4 p-2 rounded-full">
                        Delete Selected
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex p-5 pt-1">
                  <table className="w-full text-sm text-left rtl:text-right text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                      <tr>
                        <th scope="col" className="p-4">
                          <div className="flex items-center">
                            <input
                              id="checkbox-all"
                              type="checkbox"
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                              onChange={(e) =>
                                handleSelectAll(e.target.checked)
                              }
                            />
                            <label htmlFor="checkbox-all" className="sr-only">
                              Select All
                            </label>
                          </div>
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Name
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Time
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Date
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Doctor
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointmentsHp.map((appointmentHp) => (
                        <tr
                          className="bg-white border-b"
                          key={appointmentHp._id}
                        >
                          <td className="w-4 p-4">
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                checked={selectedAppointment.includes(
                                  appointmentHp._id
                                )}
                                onChange={() =>
                                  handleCheckboxChange(appointmentHp._id)
                                }
                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                              />
                              <label
                                htmlFor={`checkbox-${appointmentHp._id}`}
                                className="sr-only"
                              >
                                checkbox
                              </label>
                            </div>
                          </td>
                          <th
                            scope="row"
                            className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap "
                          >
                            {appointmentHp.patient.name}
                          </th>
                          <td className="px-6 py-4">{appointmentHp.time}</td>
                          <td className="px-6 py-4">{appointmentHp.date}</td>
                          <td className="px-6 py-4">
                          </td>
                          <td className="px-6 py-4 flex gap-2">

                            <span className={`bg-${appointmentHp.confirmation_status === 'Pending' ? 'red': 'green'}-100 text-${appointmentHp.confirmation_status === 'pending' ? 'red': 'green'}-600 p-2 rounded-xl`}>{appointmentHp.confirmation_status}</span>
                            <button
                              onClick={event => {
                                modalOpen();
                                setActiveId(appointmentHp._id);
                              }}
                              className="font-medium text-blue-500 bg-blue-100 rounded-xl px-5 py-2 hover:bg-blue-200"
                            >
                              <i className="fi fi-rr-edit"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment modal Start*/}
      <div
        id="modalContainer"
        className="modal modalOpen flex items-center justify-center hidden absolute top-0 left-0 h-screen w-screen bg-black bg-opacity-20"
      >
        <div className="flex flex-col bg-white rounded-2xl w-[450px] shadow-xl p-5">
          <div className="flex items-center justify-between header mb-4">
            <div className="flex"></div>
            <div className="flex">
              <button
                onClick={modalClose}
                className="h-10 w-10 hover:bg-red-100 hover:text-red-500 rounded-xl"
              >
                <i className="fi fi-rr-cross"></i>
              </button>
            </div>
          </div>
          <div className="flex flex-col w-full">
            <div className="flex flex-col justify-center items-center mb-4 -mt-4 w-full">
              <h1 className="text-2xl font-semibold">Are you sure?</h1>
              <span className="text-center my-4">
                Are you sure you want to confirm this action?
              </span>
            </div>
            <div className="flex gap-5 w-full">
              <button
                onClick={confirmAction}
                className="w-full px-5 py-3 bg-green-100 text-teal-500 rounded-xl hover:bg-teal-500 hover:text-white transition-all"
              >
                Yes
              </button>
              <button
                onClick={declineAction}
                className="w-full px-5 py-3 bg-red-100 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
              >
                Decline
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment modal End*/}

      <ToastContainer />
    </>
  );
}
