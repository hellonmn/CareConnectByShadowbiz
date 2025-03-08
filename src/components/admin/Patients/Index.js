import React, { useEffect, useContext, useState } from "react";
import doctorContext from "../../../context/doctors/doctorContext";
import Sidebar from "../layouts/Sidebar";
import DoctorItem from "../components/DoctorItem";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { Button } from "flowbite-react";

export default function Index() {
  const context = useContext(doctorContext);
  const { doctors, fetchDoctors, deleteDoctor, loading } = context;

  const [selectedDoctors, setSelectedDoctors] = useState([]);

  const handleCheckboxChange = (doctorId) => {
    if (selectedDoctors.includes(doctorId)) {
      setSelectedDoctors(selectedDoctors.filter((id) => id !== doctorId));
    } else {
      setSelectedDoctors([...selectedDoctors, doctorId]);
    }
  };

  // Handle select all checkbox
  const handleSelectAll = (isChecked) => {
    if (isChecked) {
      // Select all doctors
      setSelectedDoctors(doctors.map((doctor) => doctor._id));
    } else {
      // Deselect all doctors
      setSelectedDoctors([]);
    }
  };

  // Handle delete operation
  const handleDelete = async () => {
    if (selectedDoctors.length === 0) return;

    // Display toast notification with promise
    toast.promise(
      async () => {
        await Promise.all(
          selectedDoctors.map(async (doctorId) => {
            await deleteDoctor(doctorId); // deleteDoctor is an API call in my context
          })
        );
        setSelectedDoctors([]); // Clear selection after deletion
      },
      {
        pending: "Deleting doctors...",
        success: "Doctors deleted successfully",
        error: "Error occurred while deleting doctors",
      }
    );
  };

  useEffect(() => {
    // Fetch doctors on component mount
    fetchDoctors();
  }, []);

  const modalOpen1 = () => {
    const modalContainer1 = document.getElementById("modalContainer1");

    modalContainer1.classList.remove("hidden");
    modalContainer1.style.opacity = 1;
  };

  const modalClose1 = () => {
    const modalContainer1 = document.getElementById("modalContainer1");

    modalContainer1.classList.add("hidden");
    modalContainer1.style.opacity = 0;
  };
  const modalOpen2 = () => {
    const modalContainer2 = document.getElementById("modalContainer2");

    modalContainer2.classList.remove("hidden");
    modalContainer2.style.opacity = 1;
  };

  const modalClose2 = () => {
    const modalContainer2 = document.getElementById("modalContainer2");

    modalContainer2.classList.add("hidden");
    modalContainer2.style.opacity = 0;
  };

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
                          Patients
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
                      All Patients
                    </span>
                  </div>
                  <div className="flex">
                    {selectedDoctors.length > 0 && (
                      <button
                        onClick={handleDelete}
                        className="bg-red-50 border border-red-200 hover:bg-red-500 hover:text-white text-red-500 px-4 p-2 rounded-full"
                      >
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
                              className="w-4 h-4 text-teal-600 bg-gray-100 border-gray-300 rounded focus:ring-teal-500"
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
                          Phone
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Blood Group
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white border-b">
                        <td className="w-4 p-4">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              onChange={() => handleCheckboxChange(1)}
                              className="w-4 h-4 text-teal-600 bg-gray-100 border-gray-300 rounded focus:ring-teal-500"
                            />
                            <label htmlFor={`checkbox-1`} className="sr-only">
                              checkbox
                            </label>
                          </div>
                        </td>
                        <th
                          scope="row"
                          className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap "
                        >
                          <button onClick={modalOpen1}>Rohit Shetty</button>
                        </th>
                        <td className="px-6 py-4">+917878075119</td>
                        <td className="px-6 py-4">A+</td>
                      </tr>

                      {/* Row 2 */}

                      <tr className="bg-white border-b">
                        <td className="w-4 p-4">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              onChange={() => handleCheckboxChange(1)}
                              className="w-4 h-4 text-teal-600 bg-gray-100 border-gray-300 rounded focus:ring-teal-500"
                            />
                            <label htmlFor={`checkbox-1`} className="sr-only">
                              checkbox
                            </label>
                          </div>
                        </td>
                        <th
                          scope="row"
                          className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap "
                        >
                          <button onClick={modalOpen2}>Akshay Kumar</button>
                        </th>
                        <td className="px-6 py-4">+917073197237</td>
                        <td className="px-6 py-4">A+</td>
                      </tr>

                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Patient modal Start*/}
      <div
        id="modalContainer1"
        className="modal modalOpen flex items-center justify-center hidden absolute top-0 left-0 h-screen w-screen bg-black bg-opacity-20"
      >
        <div className="flex flex-col bg-white rounded-2xl w-[550px] h-[500px] shadow-xl p-5">
          <div className="flex items-center justify-between header mb-4">
            <span className="text-lg font-semibold ml-5">Patient Details</span>
            <div className="flex">
              <button
                onClick={modalClose1}
                className="h-10 w-10 hover:bg-red-100 hover:text-red-500 rounded-xl"
              >
                <i className="fi fi-rr-cross"></i>
              </button>
            </div>
          </div>
          <div className="flex gap-2 items-center h-fit px-5">
            <div className="flex items-center justify-center w-28 h-28 bg-gray-200 rounded-full">
              <i className="fi fi-rr-user text-6xl text-gray-400"></i>
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-lg font-semibold">Rohit Shetty</h1>
              <div className="flex items-center gap-1 text-sm text-gray-500 bg-gray-100 p-2 rounded-xl">
                <i className="fi fi-rr-phone-call text-xs"></i>
                <span className="">+91 70731-97237</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between w-full mt-4 overflow-y-auto">
            <div className="mb-4 border-b border-gray-200 dark:border-gray-700">
              <ul
                className="flex flex-wrap -mb-px text-sm font-medium text-center"
                id="default-tab"
                data-tabs-toggle="#default-tab-content"
                role="tablist"
              >
                <li className="me-2" role="presentation">
                  <button
                    className="flex p-4 gap-2 items-center border-b-2 rounded-t-lg text-teal-500 border-b-teal-500"
                    id="profile-tab"
                    data-tabs-target="#profile"
                    type="button"
                    role="tab"
                    aria-controls="profile"
                    aria-selected="false"
                  >
                    <i className="fi fi-rr-user"></i>
                    <span>Profile</span>
                  </button>
                </li>
                <li className="me-2" role="presentation">
                  <button
                    className="flex p-4 gap-2 items-center border-b-2 rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                    id="bookedAppointment-tab"
                    data-tabs-target="#bookedAppointment"
                    type="button"
                    role="tab"
                    aria-controls="bookedAppointment"
                    aria-selected="false"
                  >
                    <i className="fi fi-rr-memo-circle-check"></i>
                    <span>Booked Appointment</span>
                  </button>
                </li>
                <li className="" role="presentation">
                  <button
                    className="flex p-4 gap-2 items-center border-b-2 rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                    id="recentAppointment-tab"
                    data-tabs-target="#recentAppointment"
                    type="button"
                    role="tab"
                    aria-controls="recentAppointment"
                    aria-selected="false"
                  >
                    <i className="fi fi-rr-time-past"></i>
                    <span>Recent Appointments</span>
                  </button>
                </li>
              </ul>
            </div>
            <div id="default-tab-content" className="w-full">
              <div
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800"
                id="profile"
                role="tabpanel"
                aria-labelledby="profile-tab"
              >
                <div className="flex flex-col w-full">
                  <div className="flex flex-col justify-center gap-4">
                    <div className="flex items-center gap-1 bg-green-100 rounded-xl p-2 px-4 w-full">
                      <i className="fi fi-rr-syringe-injection-blood h-6 w-6 bg-teal-500 rounded-full text-white"></i>
                      <span className="text-teal-500">Blood Group:</span>
                      <div className="flex items-center">
                        <span>A+</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-green-100 rounded-xl p-2 px-4 w-full">
                      <i className="fi fi-rr-disease h-6 w-6 bg-teal-500 rounded-full text-white"></i>
                      <span className="text-teal-500">Medical Disease:</span>
                      <div className="flex items-center">
                        <span>Corona Virus</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-green-100 rounded-xl p-2 px-4 w-full">
                      <i className="fi fi-rr-age-alt h-6 w-6 bg-teal-500 rounded-full text-white"></i>
                      <span className="text-teal-500">Age:</span>
                      <div className="flex items-center">
                        <span>45</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-green-100 rounded-xl p-2 px-4 w-full">
                      <i className="fi fi-rr-age-alt h-6 w-6 bg-teal-500 rounded-full text-white"></i>
                      <span className="text-teal-500">DOB:</span>
                      <div className="flex items-center">
                        <span>26/07/2005</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="hidden p-4 rounded-lg bg-gray-50 dark:bg-gray-800 w-full"
                id="bookedAppointment"
                role="tabpanel"
                aria-labelledby="bookedAppointment-tab"
              >
                <div className="flex flex-col gap-2 w-full">
                  <div className="flex flex-col w-full bg-green-100 rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <i className="fi fi-rr-memo-circle-check h-8 w-8 bg-teal-500 text-white rounded-full"></i>
                      <span>Appointment 1</span>
                    </div>
                    <div className="flex flex-col pl-10 mt-4">
                      <div className="flex flex-col gap-2 border-l-4 rounlxl border-teal-600 pl-2">
                        <div className="flex items-center gap-2 text-gray-500">
                          <i className="fi fi-rr-user h-5 w-5 text-teal-600 rounded-full"></i>
                          <span>Dr. Yash Gupta</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <i className="fi fi-rr-clock h-5 w-5 text-teal-600 rounded-full"></i>
                          <span>04:55</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <i className="fi fi-rr-calendar h-5 w-5 text-teal-600 rounded-full"></i>
                          <span>12 Oct, 2024</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="hidden p-4 rounded-lg bg-gray-50 dark:bg-gray-800 w-full "
                id="recentAppointment"
                role="tabpanel"
                aria-labelledby="recentAppointment-tab"
              >
                <div className="flex flex-col gap-2 w-full overflow-y-auto">
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex flex-col w-full bg-green-100 rounded-xl p-4">
                      <div className="flex items-center gap-2">
                        <i className="fi fi-rr-memo-circle-check h-8 w-8 bg-teal-500 text-white rounded-full"></i>
                        <span>Appointment 1</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex flex-col w-full bg-green-100 rounded-xl p-4">
                      <div className="flex items-center gap-2">
                        <i className="fi fi-rr-memo-circle-check h-8 w-8 bg-teal-500 text-white rounded-full"></i>
                        <span>Appointment 2</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex flex-col w-full bg-green-100 rounded-xl p-4">
                      <div className="flex items-center gap-2">
                        <i className="fi fi-rr-memo-circle-check h-8 w-8 bg-teal-500 text-white rounded-full"></i>
                        <span>Appointment 3</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>



      <div
        id="modalContainer2"
        className="modal modalOpen flex items-center justify-center hidden absolute top-0 left-0 h-screen w-screen bg-black bg-opacity-20"
      >
        <div className="flex flex-col bg-white rounded-2xl w-[550px] h-[500px] shadow-xl p-5">
          <div className="flex items-center justify-between header mb-4">
            <span className="text-lg font-semibold ml-5">Patient Details</span>
            <div className="flex">
              <button
                onClick={modalClose2}
                className="h-10 w-10 hover:bg-red-100 hover:text-red-500 rounded-xl"
              >
                <i className="fi fi-rr-cross"></i>
              </button>
            </div>
          </div>
          <div className="flex gap-2 items-center h-fit px-5">
            <div className="flex items-center justify-center w-28 h-28 bg-gray-200 rounded-full">
              <i className="fi fi-rr-user text-6xl text-gray-400"></i>
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-lg font-semibold">Akshay Kumar</h1>
              <div className="flex items-center gap-1 text-sm text-gray-500 bg-gray-100 p-2 rounded-xl">
                <i className="fi fi-rr-phone-call text-xs"></i>
                <span className="">+91 70731-97237</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between w-full mt-4 overflow-y-auto">
            <div className="mb-4 border-b border-gray-200 dark:border-gray-700">
              <ul
                className="flex flex-wrap -mb-px text-sm font-medium text-center"
                id="default-tab"
                data-tabs-toggle="#default-tab-content"
                role="tablist"
              >
                <li className="me-2" role="presentation">
                  <button
                    className="flex p-4 gap-2 items-center border-b-2 rounded-t-lg text-teal-500 border-b-teal-500"
                    id="profile-tab"
                    data-tabs-target="#profile"
                    type="button"
                    role="tab"
                    aria-controls="profile"
                    aria-selected="false"
                  >
                    <i className="fi fi-rr-user"></i>
                    <span>Profile</span>
                  </button>
                </li>
                <li className="me-2" role="presentation">
                  <button
                    className="flex p-4 gap-2 items-center border-b-2 rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                    id="bookedAppointment-tab"
                    data-tabs-target="#bookedAppointment"
                    type="button"
                    role="tab"
                    aria-controls="bookedAppointment"
                    aria-selected="false"
                  >
                    <i className="fi fi-rr-memo-circle-check"></i>
                    <span>Booked Appointment</span>
                  </button>
                </li>
                <li className="" role="presentation">
                  <button
                    className="flex p-4 gap-2 items-center border-b-2 rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                    id="recentAppointment-tab"
                    data-tabs-target="#recentAppointment"
                    type="button"
                    role="tab"
                    aria-controls="recentAppointment"
                    aria-selected="false"
                  >
                    <i className="fi fi-rr-time-past"></i>
                    <span>Recent Appointments</span>
                  </button>
                </li>
              </ul>
            </div>
            <div id="default-tab-content" className="w-full">
              <div
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800"
                id="profile"
                role="tabpanel"
                aria-labelledby="profile-tab"
              >
                <div className="flex flex-col w-full">
                  <div className="flex flex-col justify-center gap-4">
                    <div className="flex items-center gap-1 bg-green-100 rounded-xl p-2 px-4 w-full">
                      <i className="fi fi-rr-syringe-injection-blood h-6 w-6 bg-teal-500 rounded-full text-white"></i>
                      <span className="text-teal-500">Blood Group:</span>
                      <div className="flex items-center">
                        <span>O+</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-green-100 rounded-xl p-2 px-4 w-full">
                      <i className="fi fi-rr-disease h-6 w-6 bg-teal-500 rounded-full text-white"></i>
                      <span className="text-teal-500">Medical Disease:</span>
                      <div className="flex items-center">
                        <span>Dengue</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-green-100 rounded-xl p-2 px-4 w-full">
                      <i className="fi fi-rr-age-alt h-6 w-6 bg-teal-500 rounded-full text-white"></i>
                      <span className="text-teal-500">Age:</span>
                      <div className="flex items-center">
                        <span>55</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-green-100 rounded-xl p-2 px-4 w-full">
                      <i className="fi fi-rr-age-alt h-6 w-6 bg-teal-500 rounded-full text-white"></i>
                      <span className="text-teal-500">DOB:</span>
                      <div className="flex items-center">
                        <span>26/07/2005</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="hidden p-4 rounded-lg bg-gray-50 dark:bg-gray-800 w-full"
                id="bookedAppointment"
                role="tabpanel"
                aria-labelledby="bookedAppointment-tab"
              >
                <div className="flex flex-col gap-2 w-full">
                  <div className="flex flex-col w-full bg-green-100 rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <i className="fi fi-rr-memo-circle-check h-8 w-8 bg-teal-500 text-white rounded-full"></i>
                      <span>Appointment 1</span>
                    </div>
                    <div className="flex flex-col pl-10 mt-4">
                      <div className="flex flex-col gap-2 border-l-4 rounlxl border-teal-600 pl-2">
                        <div className="flex items-center gap-2 text-gray-500">
                          <i className="fi fi-rr-user h-5 w-5 text-teal-600 rounded-full"></i>
                          <span>Dr. Yash Gupta</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <i className="fi fi-rr-clock h-5 w-5 text-teal-600 rounded-full"></i>
                          <span>04:55</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <i className="fi fi-rr-calendar h-5 w-5 text-teal-600 rounded-full"></i>
                          <span>12 Oct, 2024</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="hidden p-4 rounded-lg bg-gray-50 dark:bg-gray-800 w-full "
                id="recentAppointment"
                role="tabpanel"
                aria-labelledby="recentAppointment-tab"
              >
                <div className="flex flex-col gap-2 w-full overflow-y-auto">
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex flex-col w-full bg-green-100 rounded-xl p-4">
                      <div className="flex items-center gap-2">
                        <i className="fi fi-rr-memo-circle-check h-8 w-8 bg-teal-500 text-white rounded-full"></i>
                        <span>Appointment 1</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex flex-col w-full bg-green-100 rounded-xl p-4">
                      <div className="flex items-center gap-2">
                        <i className="fi fi-rr-memo-circle-check h-8 w-8 bg-teal-500 text-white rounded-full"></i>
                        <span>Appointment 2</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex flex-col w-full bg-green-100 rounded-xl p-4">
                      <div className="flex items-center gap-2">
                        <i className="fi fi-rr-memo-circle-check h-8 w-8 bg-teal-500 text-white rounded-full"></i>
                        <span>Appointment 3</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Patient modal End*/}

      <ToastContainer />
    </>
  );
}
