import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../layouts/Sidebar";
import Header from "../layouts/Header";
import { ToastContainer, toast } from "react-toastify";

const EditDoctor = () => {
  const { doctorId } = useParams(); // Get doctor ID from URL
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
  const backendApiUrl = "http://localhost:5000";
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

  const notifySuccess = () => {
    toast.success("🦄 Success! Your appointment has been booked!", {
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

    try {
      const response = await fetch(
        `${backendApiUrl}/api/doctors/update/${doctorId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "auth-token": authToken,
          },
          body: JSON.stringify(doctorData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        console.log("Doctor updated successfully:", data);
        notifySuccess();
        navigate("/admin/doctors"); // Redirect to the doctors list after update
      } else {
        console.error("Failed to update doctor:", data);
      }
    } catch (error) {
      console.error("Error while updating doctor:", error);
    }
  };

  return (
    <>
      <div className="flex flex-col pl-64 h-screen bg-gray-200">
        <div className="flex flex-col overflow-auto">
          {/* Sidebar */}
          <Sidebar />
          <Header title="Edit profile" />

          {/* Main Content */}
          <div className="flex-1 p-6 h-full">
            <div className="mx-auto bg-white p-6 rounded-xl">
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

                {/* Available Days */}
                <div className="mb-5">
                  <label className="block mb-2 text-base font-semibold text-gray-700">
                    Available Days
                  </label>
                  <select
                    multiple
                    value={availableDays}
                    onChange={(e) => {
                      const options = Array.from(e.target.selectedOptions).map(
                        (option) => option.value
                      );
                      setAvailableDays(options);
                    }}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  >
                    <option value="Mon">Monday</option>
                    <option value="Tue">Tuesday</option>
                    <option value="Wed">Wednesday</option>
                    <option value="Thu">Thursday</option>
                    <option value="Fri">Friday</option>
                    <option value="Sat">Saturday</option>
                    <option value="Sun">Sunday</option>
                  </select>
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
                              handleSlotChange(index, "breakTo", e.target.value)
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

                {/* Submit Button */}
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleAddSlot}
                    className="text-teal-600 py-3 px-6 rounded-xl hover:bg-teal-50"
                  >
                    + Add More Slots
                  </button>
                  <button
                    type="submit"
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
    </>
  );
};

export default EditDoctor;
