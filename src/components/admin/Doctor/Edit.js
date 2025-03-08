import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Sidebar from "../layouts/Sidebar";
import { ToastContainer, toast } from "react-toastify";

const EditDoctor = (props) => {
  const { doctorId } = useParams(); // Get doctor ID from URL
  const [doctorName, setDoctorName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [bio, setBio] = useState("");
  const [availableDays, setAvailableDays] = useState([]);
  const [openSection, setOpenSection] = useState("timeSlots"); // State to manage accordion open/close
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
  const navigate = useNavigate();

  // Fetch the doctor details by ID when the component mounts
  useEffect(() => {
    const fetchDoctorDetails = async () => {
      try {
        const response = await fetch(
          `${backendApiUrl}/api/doctors/edit/${doctorId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "auth-token": authToken,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setDoctorName(data.doctorName);
          setSpecialty(data.specialty);
          setBio(data.bio);
          setAvailableDays(data.availableDays);
          setSlots(data.slots);
        } else {
          console.error("Failed to fetch doctor details");
        }
      } catch (error) {
        console.error("Error fetching doctor details:", error);
      }
    };

    fetchDoctorDetails();
  }, [doctorId, backendApiUrl, authToken]);

  const handleToggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? null : section)); // Toggle accordion section
  };

  const notifySuccess = (toastMsg) => {
    toast.success(toastMsg, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  };

  const notifyError = () => {
    toast.error("⚠️ Error! Something went wrong.", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  };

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

    const updateDoctorPromise = fetch(
      `${backendApiUrl}/api/doctors/update/${doctorId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": authToken,
        },
        body: JSON.stringify(doctorData),
      }
    )
      .then((response) => response.json())
      .then((data) => {
        if (data) {
          // Redirect after success
          setTimeout(() => navigate("/admin/doctors"), 4000);
        } else {
          throw new Error("Failed to update doctor");
        }
      })
      .catch((error) => {
        console.error("Error while updating doctor:", error);
        throw error; // Throw error to notify Toastify of the failure
      });

    // Add toast promise for handling loading, success, and error states
    toast.promise(
      updateDoctorPromise,
      {
        pending: "Updating doctor...",
        success: "Doctor updated successfully!",
        error: "Failed to update doctor. Please try again!",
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
                          Edit
                        </a>
                      </div>
                    </li>
                  </ol>
                </nav>
              </div>
              <div className="flex relative">

              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 -mt-6 h-full">
            <div className="flex flex-col bg-gray-100 w-full h-[calc(100vh-136px)] overflow-auto rounded-xl p-5">
              <div className="relative overflow-x-auto sm:rounded-lg">
                <form onSubmit={handleSubmit}>
                  {/* Doctor Details Section */}
                  <div className="mb-6">
                    <button
                      type="button"
                      className={`flex justify-between items-center w-full bg-white border border-gray-200 px-4 py-4 font-medium text-left text-gray-700 ${
                        openSection === "doctorDetails"
                          ? "rounded-t-lg"
                          : "rounded-lg"
                      } focus:outline-none`}
                      onClick={() => handleToggleSection("doctorDetails")}
                    >
                      <span
                        className={`text-${
                          openSection === "doctorDetails"
                            ? "teal-500"
                            : "gray-800"
                        } text-left`}
                      >
                        Doctor Details
                      </span>
                      <i
                        className={`fi fi-rr-angle-${
                          openSection === "doctorDetails" ? "down" : "right"
                        } text-xs text-gray-500`}
                      ></i>
                    </button>
                    {openSection === "doctorDetails" && (
                      <div className="px-4 py-3 bg-white border border-gray-200 border-t-0 rounded-b-lg">
                        {/* Doctor Name */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            Doctor Name
                          </label>
                          <input
                            type="text"
                            value={doctorName}
                            onChange={(e) => setDoctorName(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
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
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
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
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            placeholder="Enter a brief bio"
                            rows="4"
                            required
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Available Days Section */}
                  <div className="mb-6">
                    <button
                      type="button"
                      className={`flex justify-between items-center w-full bg-white border border-gray-200 px-4 py-4 font-medium text-left text-gray-700 ${
                        openSection === "availableDays"
                          ? "rounded-t-lg"
                          : "rounded-lg"
                      } focus:outline-none`}
                      onClick={() => handleToggleSection("availableDays")}
                    >
                      <span
                        className={`text-${
                          openSection === "availableDays"
                            ? "teal-500"
                            : "gray-800"
                        } text-left`}
                      >
                        Available Days
                      </span>
                      <i
                        className={`fi fi-rr-angle-${
                          openSection === "availableDays" ? "down" : "right"
                        } text-xs`}
                      />
                    </button>
                    {openSection === "availableDays" && (
                      <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-b-lg">
                        {daysOfWeek.map((day) => (
                          <button
                            key={day.value}
                            type="button"
                            className={`px-4 py-2 rounded-md ${
                              availableDays.includes(day.value)
                                ? "bg-teal-500 text-white"
                                : "bg-gray-200 text-gray-700"
                            } hover:bg-teal-600 transition duration-200`}
                            onClick={() => {
                              setAvailableDays((prev) =>
                                prev.includes(day.value)
                                  ? prev.filter((d) => d !== day.value)
                                  : [...prev, day.value]
                              );
                            }}
                          >
                            {day.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Time Slots Section */}
                  <div className="mb-6">
                    <button
                      type="button"
                      className={`flex justify-between items-center w-full bg-white border border-gray-200 px-4 py-4 font-medium text-left text-gray-700 ${
                        openSection === "timeSlots"
                          ? "rounded-t-lg"
                          : "rounded-lg"
                      } focus:outline-none`}
                      onClick={() => handleToggleSection("timeSlots")}
                    >
                      <span
                        className={`text-${
                          openSection === "timeSlots" ? "teal-500" : "gray-800"
                        } text-left`}
                      >
                        Time Slots
                      </span>
                      <i
                        className={`fi fi-rr-angle-${
                          openSection === "timeSlots" ? "down" : "right"
                        } text-xs text-gray-500`}
                      ></i>
                    </button>
                    {openSection === "timeSlots" && (
                      <div className="px-4 py-3 bg-white border border-gray-200 border-t-0 rounded-b-lg">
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
                                    handleSlotChange(
                                      index,
                                      "day",
                                      e.target.value
                                    )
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
                                    handleSlotChange(
                                      index,
                                      "from",
                                      e.target.value
                                    )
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
                                    handleSlotChange(
                                      index,
                                      "to",
                                      e.target.value
                                    )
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
                    )}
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

export default EditDoctor;
