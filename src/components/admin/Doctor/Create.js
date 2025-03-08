import React, { useState } from "react";
import Sidebar from "../layouts/Sidebar";
import Header from "../layouts/Header";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

const Create = (props) => {
  const [doctorName, setDoctorName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [bio, setBio] = useState("");
  const [availableDays, setAvailableDays] = useState([]);
  const [slots, setSlots] = useState([
    {
      day: "",
      from: "",
      to: "",
      breakFrom: "",
      breakTo: "",
      slotDuration: "",
      gapBetweenSlots: "",
    },
  ]);
  const backendApiUrl = props.backendUrl;
  const authToken = localStorage.getItem("authToken");

  const handleAddSlot = () => {
    setSlots([
      ...slots,
      {
        day: "",
        from: "",
        to: "",
        breakFrom: "",
        breakTo: "",
        slotDuration: "",
        gapBetweenSlots: "",
      },
    ]);
  };

  const handleRemoveSlot = (index) => {
    const newSlots = slots.filter((_, i) => i !== index);
    setSlots(newSlots);
  };

  const handleSlotChange = (index, field, value) => {
    const newSlots = [...slots];
    newSlots[index][field] = value;
    setSlots(newSlots);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const doctorData = {
      doctorName,
      specialty,
      bio,
      availableDays,
      slots,
    };
    console.log(authToken);

    const createDoctorPromise = fetch(`${backendApiUrl}/api/doctors/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": authToken,
      },
      body: JSON.stringify(doctorData),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data) {
          //   console.log("Doctor created successfully:", data);
        } else {
          throw new Error("Failed to create doctor");
        }
      })
      .catch((error) => {
        // console.error("Error while creating doctor:", error);
        throw error;
      });

    toast.promise(
      createDoctorPromise,
      {
        pending: "Creating doctor...",
        success: "Doctor created successfully!",
        error: "Failed to create doctor. Please try again!",
      },
      {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      }
    );
  };

  const daysOfWeek = [
    { value: "Mon", label: "Monday" },
    { value: "Tue", label: "Tuesday" },
    { value: "Wed", label: "Wednesday" },
    { value: "Thu", label: "Thursday" },
    { value: "Fri", label: "Friday" },
    { value: "Sat", label: "Saturday" },
    { value: "Sun", label: "Sunday" },
  ];

  const handleDayClick = (day) => {
    if (availableDays.includes(day)) {
      setAvailableDays(availableDays.filter((d) => d !== day)); 
    } else {
      setAvailableDays([...availableDays, day]); 
    }
  };

  return (
    <>
      <div className="flex flex-col pl-64 h-screen bg-white">
        {/* Sidebar */}
        <Sidebar />
        <div className="flex flex-col">
          <div className="flex items-center px-5 h-28">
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
                    <li>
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
                        <Link
                          to="/admin/doctors/"
                          className="ms-1 text-sm font-medium text-gray-700 hover:text-teal-600 md:ms-2 "
                        >
                          Doctors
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
                          Create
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
          <div className="flex-1 p-6 -mt-6 ">
            <div className="flex flex-col bg-gray-100 w-full h-[calc(100vh-136px)] overflow-auto rounded-xl p-5">
              <div className="bg-white p-6 rounded-xl">
                <form onSubmit={handleSubmit}>
                  {/* Doctor Name */}
                  <div className="mb-5">
                    <label className="block mb-2 text-base font-semibold text-gray-700">
                      Doctor Name
                    </label>
                    <input
                      type="text"
                      value={doctorName}
                      onChange={(e) => setDoctorName(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500 focus:outline-teal-600"
                      placeholder="Enter doctor's name"
                      required
                    />
                  </div>

                  {/* Specialty */}
                  <div className="mb-5">
                    <label className="block mb-2 text-base font-semibold text-gray-700">
                      Specialty
                    </label>
                    <input
                      type="text"
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500 focus:outline-teal-600"
                      placeholder="Enter specialty"
                      required
                    />
                  </div>

                  {/* Bio */}
                  <div className="mb-5">
                    <label className="block mb-2 text-base font-semibold text-gray-700">
                      Bio
                    </label>
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500 focus:outline-teal-600"
                      placeholder="Enter a brief bio"
                      rows="4"
                      required
                    />
                  </div>

                  {/* Available Days */}
                  <div className="mb-5">
                    <label className="block mb-2 text-base font-semibold text-gray-700">
                      Available Days
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {daysOfWeek.map(({ value, label }) => (
                        <button
                          type="button"
                          key={value}
                          onClick={() => handleDayClick(value)}
                          className={`p-2 rounded-lg transition-all ${
                            availableDays.includes(value)
                              ? "bg-teal-500 text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-teal-100"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div className="mb-5">
                    <h3 className="text-base font-semibold text-gray-700 mb-3">
                      Time Slots
                    </h3>
                    {slots.map((slot, index) => (
                      <div
                        key={index}
                        className="relative group flex flex-col mb-4 rounded-lg border"
                      >
                        <div className="flex items-center px-4 rounded-t-xl h-12 w-full bg-gray-100 border-b border-gray-200">
                          <label className="mb-2 text-lg font-semibold text-teal-600">
                            Slot {index + 1}
                          </label>
                        </div>

                        <div className="grid grid-cols-3 gap-4 p-4 mb-2">
                          <div className="flex flex-col w-full">
                            <label className="block mb-2 text-base font-semibold text-gray-700">
                              Day:
                            </label>
                            <select
                              value={slot.day}
                              onChange={(e) =>
                                handleSlotChange(index, "day", e.target.value)
                              }
                              className="p-2 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                              required
                            >
                              <option value="">Select Day</option>
                              {[
                                "Mon",
                                "Tue",
                                "Wed",
                                "Thu",
                                "Fri",
                                "Sat",
                                "Sun",
                              ].map((day) => (
                                <option key={day} value={day}>
                                  {day}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="flex flex-col w-full">
                            <label className="block mb-2 text-base font-semibold text-gray-700">
                              From:
                            </label>
                            <input
                              type="time"
                              value={slot.from}
                              onChange={(e) =>
                                handleSlotChange(index, "from", e.target.value)
                              }
                              className="p-2 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                              required
                            />
                          </div>
                          <div className="flex flex-col w-full">
                            <label className="block mb-2 text-base font-semibold text-gray-700">
                              To:
                            </label>
                            <input
                              type="time"
                              value={slot.to}
                              onChange={(e) =>
                                handleSlotChange(index, "to", e.target.value)
                              }
                              className="p-2 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 p-4 mb-2">
                          <div className="flex flex-col w-full">
                            <label className="block mb-2 text-base font-semibold text-gray-700">
                              Break From:
                            </label>
                            <input
                              type="time"
                              value={slot.breakFrom}
                              onChange={(e) =>
                                handleSlotChange(
                                  index,
                                  "breakFrom",
                                  e.target.value
                                )
                              }
                              className="p-2 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            />
                          </div>
                          <div className="flex flex-col w-full">
                            <label className="block mb-2 text-base font-semibold text-gray-700">
                              Break To:
                            </label>
                            <input
                              type="time"
                              value={slot.breakTo}
                              onChange={(e) =>
                                handleSlotChange(
                                  index,
                                  "breakTo",
                                  e.target.value
                                )
                              }
                              className="p-2 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 p-4 mb-2">
                          <div className="flex flex-col w-full">
                            <label className="block mb-2 text-base font-semibold text-gray-700">
                              Slot Duration:
                            </label>
                            <input
                              type="number"
                              placeholder="Slot Duration (min)"
                              value={slot.slotDuration}
                              onChange={(e) =>
                                handleSlotChange(
                                  index,
                                  "slotDuration",
                                  e.target.value
                                )
                              }
                              className="p-2 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                              required
                            />
                          </div>
                          <div className="flex flex-col w-full">
                            <label className="block mb-2 text-base font-semibold text-gray-700">
                              Gap Between Slots:
                            </label>
                            <input
                              type="number"
                              placeholder="Gap Between Slots (min)"
                              value={slot.gapBetweenSlots}
                              onChange={(e) =>
                                handleSlotChange(
                                  index,
                                  "gapBetweenSlots",
                                  e.target.value
                                )
                              }
                              className="p-2 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                              required
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          className="absolute hidden group-hover:block right-2 top-2 text-red-500 text-xs bg-red-100 rounded-xl h-8 w-8 hover:bg-red-500 hover:text-white"
                          onClick={() => handleRemoveSlot(index)}
                        >
                          <i className="fi fi-rr-cross"></i>
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={handleAddSlot}
                      className="text-teal-600 py-3 px-6 rounded-lg hover:bg-teal-50"
                    >
                      + Add More Slots
                    </button>
                    <button
                      className="bg-teal-600 text-white py-3 px-6 rounded-xl shadow-lg hover:bg-teal-700"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default Create;
