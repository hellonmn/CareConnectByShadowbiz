import React, { useState, useEffect, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import LoadingDoctorDetails from "./LoadingDoctorDetails";
import SuccessPopup from "./SuccessPopup";
import { motion, AnimatePresence } from "framer-motion";

const DoctorDetails = (props) => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [slotConfig, setSlotConfig] = useState([]);
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const [showBottomButtons, setShowBottomButtons] = useState(false);
  const [selectedSlotTime, setSelectedSlotTime] = useState("");
  const backendApiUrl = props.backendUrl;
  const [showSuccess, setShowSuccess] = useState(false);
  const authToken = localStorage.getItem("authToken");
  const navigate = useNavigate();

  const handleSuccessPopupVisibility = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const dateButtonRefs = useRef([]);
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const generateSlots = ({
    _id,
    day,
    from,
    to,
    slotDuration,
    gapBetweenSlots,
    breakFrom,
    breakTo,
  }) => {
    const slots = [];
    const [startHour, startMinute] = from.split(":").map(Number);
    const [endHour, endMinute] = to.split(":").map(Number);
    const breakStartTime = breakFrom
      ? breakFrom
        .split(":")
        .map(Number)
        .reduce((h, m) => h * 60 + m)
      : 0;
    const breakEndTime = breakTo
      ? breakTo
        .split(":")
        .map(Number)
        .reduce((h, m) => h * 60 + m)
      : 0;
    let currentTime = startHour * 60 + startMinute;

    while (currentTime + slotDuration <= endHour * 60 + endMinute) {
      if (
        !(
          currentTime + slotDuration > breakStartTime &&
          currentTime < breakEndTime
        )
      ) {
        const slotStart = `${String(Math.floor(currentTime / 60)).padStart(
          2,
          "0"
        )}:${String(currentTime % 60).padStart(2, "0")}`;
        const slotEnd = `${String(
          Math.floor((currentTime + slotDuration) / 60)
        ).padStart(2, "0")}:${String(
          (currentTime + slotDuration) % 60
        ).padStart(2, "0")}`;
        const slotId = _id;
        slots.push({ slotId, day, slotStart, slotEnd });
      }
      currentTime += slotDuration + gapBetweenSlots;
    }
    return slots;
  };

  const fetchDoctor = async () => {
    try {
      const response = await fetch(`${backendApiUrl}/api/doctors/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": authToken,
        },
      });
      if (response.ok) {
        const result = await response.json();
        setDoctor(result);
        setSlotConfig(result.slots);
      }
    } catch (error) {
      console.error("Error fetching doctor details", error);
    }
  };

  const fetchAppointments = async (date) => {
    try {
      const response = await fetch(
        `${backendApiUrl}/api/appointments/${id}/${date}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": authToken
          },
        }
      );
      if (response.ok) {
        const result = await response.json();
        setBookedSlots(
          result.map((appointment) => ({
            slotId: appointment.slot,
            time: appointment.time,
          }))
        );
      }
    } catch (error) {
      console.error("Error fetching appointments", error);
    }
  };

  useEffect(() => {
    fetchDoctor();
    const getUser = async () => {
      try {
        const response = await fetch(
          `${backendApiUrl}/api/auth/getuser`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "auth-token": authToken
            },
          }
        );
        if (!response.ok) {
          navigate("/login")
        }
      } catch (error) {
        console.error("Error fetching user data", error);
        navigate("/login");
      }
    }

    getUser();
  }, [id, backendApiUrl, authToken, navigate]);

  useEffect(() => {
    if (slotConfig.length > 0) {
      const today = new Date();
      const currentDay = dayNames[today.getDay()];
      const currentDate = today.getDate();
      setSelectedDate(currentDate);
      const selectedSlotConfig = slotConfig.find(
        (slot) => slot.day === currentDay
      );
      if (selectedSlotConfig) {
        const generatedSlots = generateSlots(selectedSlotConfig);
        setAvailableSlots(generatedSlots);
      }
    }
  }, [slotConfig]);

  useEffect(() => {
    if (selectedDate && slotConfig.length > 0) {
      const today = new Date();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const formattedDate = String(selectedDate).padStart(2, '0');
      const appointmentDate = `${today.getFullYear()}-${month}-${formattedDate}`;

      fetchAppointments(appointmentDate);

      const currentDayIndex = today.getDay();
      const selectedDayIndex =
        (currentDayIndex + (selectedDate - today.getDate())) % 7;
      const selectedDay = dayNames[selectedDayIndex];
      const selectedSlotConfig = slotConfig.find(
        (slot) => slot.day === selectedDay
      );

      if (selectedSlotConfig) {
        const generatedSlots = generateSlots(selectedSlotConfig);
        setAvailableSlots(generatedSlots);
      } else {
        setAvailableSlots([]);
      }

      // Clear selected slot when date changes
      setSelectedSlot("");
      setSelectedSlotTime("");
      setShowBottomButtons(false);
    }
  }, [selectedDate, slotConfig]);

  useEffect(() => {
    const selectedButtonRef = dateButtonRefs.current[selectedDate - 8];
    if (selectedButtonRef) {
      selectedButtonRef.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedDate]);

  const isSlotBooked = (slotStart) => {
    const normalizeTime = (time) => {
      if (!time) return '';
      const [hours, minutes] = time.split(':');
      return `${hours.padStart(2, '0')}:${minutes}`;
    };

    const normalizedSlotStart = normalizeTime(slotStart);

    return bookedSlots.some(bookedSlot => {
      const normalizedBookedTime = normalizeTime(bookedSlot.time);
      return normalizedBookedTime === normalizedSlotStart;
    });
  };

  const handleSlotChange = (event) => {
    const selectedValue = event.target.value;
    const slotId = event.target.dataset.slotid;

    // If the same slot is clicked again, deselect it
    if (selectedSlot === selectedValue) {
      setSelectedSlot("");
      setSelectedSlotId("");
      setSelectedSlotTime("");
      setShowBottomButtons(false);
    } else {
      setSelectedSlot(selectedValue);
      setSelectedSlotId(slotId);
      setSelectedSlotTime(selectedValue);
      setShowBottomButtons(true);
    }
  };

  const handleDateClick = (day) => {
    // Only change if a different date is selected
    if (selectedDate !== day) {
      setSelectedDate(day);
      setSelectedSlot("");
      setSelectedSlotTime("");
      setShowBottomButtons(false);
    }
  };

  const bookAppointment = async () => {
    if (selectedSlot) {
      const [slotStart] = selectedSlot.split(" - ");
      const today = new Date();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate).padStart(2, '0');
      const appointmentDate = `${today.getFullYear()}-${month}-${day}`;

      const payload = {
        date: appointmentDate,
        time: slotStart,
        slotId: selectedSlotId,
        doctorId: id,
        hospitalId: doctor.user,
      };

      try {
        const response = await fetch(`${backendApiUrl}/api/appointments/book`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "auth-token": authToken
          },
          body: JSON.stringify(payload),
        });
        if (response.ok) {
          fetchAppointments(appointmentDate);
          handleSuccessPopupVisibility();
          setSelectedSlot("");
          setShowBottomButtons(false);
        } else {
          alert("Error booking appointment. Please try again.");
        }
      } catch (error) {
        console.error("Error booking appointment", error);
        alert("Error booking appointment. Please try again.");
      }
    } else {
      alert("Please select a slot first.");
    }
  };

  if (!doctor) return <LoadingDoctorDetails />;
  const today = new Date();

  const daysInMonth = Array.from(
    { length: 31 - today.getDate() + 1 },
    (_, i) => today.getDate() + i
  );

  const getCurrentDayName = () => {
    const dayIndex = (today.getDay() + (selectedDate - today.getDate())) % 7;
    return dayNames[dayIndex];
  };

  return (
    <>
      <div className="p-4 min-h-screen max-w-lg mx-auto pb-24">
        <div className="fixed bg-white top-0 left-0 p-4 w-full flex justify-between items-center text-lg font-semibold mb-4 z-10">
          <Link to="/appointments" className="flex gap-3 items-center">
            <div className="flex items-start justify-center">
              <i className="fi fi-rr-angle-left text-sm"></i>
            </div>
            <span className="text-sm">Select Doctor for Appointment</span>
          </Link>
          <div className="flex gap-2">
            <i className="fi fi-bs-menu-dots-vertical text-sm"></i>
          </div>
        </div>
        <div className="space-y-4 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-2 flex items-center w-full"
          >
            <div className="flex items-center justify-center w-24 h-24 bg-gray-100 rounded-xl mr-4">
              <i className='fi fi-rr-user-md text-6xl text-gray-300'></i>
            </div>
            <div className="w-4/6 flex flex-col gap-2">
              <div className="flex flex-col items-center gap-1">
                <h1 className="w-full text-base font-bold">
                  {doctor.doctorName}
                </h1>
                <span className="w-full text-sm text-gray-400 ">
                  Cardiologist
                </span>
              </div>
              <div className="flex gap-2 mt-2">
                <div className="flex gap-2 text-[15px] bg-teal-50 rounded-full text-teal-500 px-2 py-1 w-fit">
                  <i className="fi fi-rr-star not-italic">
                    <span className="ml-1">{doctor.rating}</span>
                  </i>
                </div>
                <div className="flex gap-2 text-[15px] bg-gray-100 rounded-full text-gray-400 px-2 py-1 w-fit">
                  <i className="fi fi-rr-marker not-italic text-nowrap">
                    <span className="ml-1">500m</span>
                  </i>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4"
          >
            <h1 className="w-full text-sm font-bold">About</h1>
            <p className="w-full mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Et
              inventore ad cum cupiditate eius asperiores, provident dolorum aut
              corrupti nam nemo accusamus deleniti dolore. Vitae delectus natus
              repellat corporis soluta.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col"
        >
          <div className="flex justify-between gap-3 mb-4 mt-8">
            <div className="flex justify-between gap-3 mb-4 overflow-x-scroll">
              {daysInMonth.map((day, index) => {
                const dayIndex = (today.getDay() + index) % 7;
                return (
                  <motion.div
                    key={day}
                    className="flex flex-col items-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <button
                      ref={(el) => (dateButtonRefs.current[index] = el)}
                      className={`flex flex-col items-center justify-center py-4 w-16 rounded-3xl transition-colors duration-300 ${selectedDate === day
                          ? "bg-teal-600 text-gray-200"
                          : "bg-gray-200 text-gray-700 hover:bg-teal-100"
                        }`}
                      onClick={() => handleDateClick(day)}
                    >
                      <span className="">{dayNames[dayIndex]}</span>
                      <span
                        className={`text-xl font-bold ${selectedDate === day ? "text-white" : "text-gray-900"
                          }`}
                      >
                        {day}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          {availableSlots.length > 0 ? (
            availableSlots.map((slot, index) => {
              const isBooked = isSlotBooked(slot.slotStart);
              return (
                <motion.label
                  key={index}
                  className={`block text-sm p-4 text-center rounded-3xl cursor-pointer border ${isBooked
                      ? "bg-red-100 text-red-400 border-red-200 cursor-not-allowed"
                      : "border-gray-200"
                    } ${selectedSlot === `${slot.slotStart} - ${slot.slotEnd}`
                      ? "bg-teal-600 text-white border-teal-600"
                      : "hover:bg-teal-50"
                    } `}
                  whileHover={!isBooked ? { scale: 1.03 } : {}}
                  whileTap={!isBooked ? { scale: 0.97 } : {}}
                  animate={
                    selectedSlot === `${slot.slotStart} - ${slot.slotEnd}`
                      ? { scale: [1, 1.08, 1] }
                      : {}
                  }
                  transition={{ duration: 0.3 }}
                >
                  <input
                    type="radio"
                    name="slot"
                    value={`${slot.slotStart} - ${slot.slotEnd}`}
                    data-slotid={slot.slotId}
                    checked={
                      selectedSlot === `${slot.slotStart} - ${slot.slotEnd}`
                    }
                    onChange={handleSlotChange}
                    className="sr-only"
                    disabled={isBooked}
                  />
                  {slot.slotStart} - {slot.slotEnd}
                </motion.label>
              );
            })
          ) : (
            <div className="flex items-center justify-center col-span-2 p-8">
              <p className="text-gray-600 text-center">No available slots for this day.</p>
            </div>
          )}
        </motion.div>

        <div className="h-20"></div>
      </div>

      <AnimatePresence>
        {showBottomButtons && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 px-4 left-0 bg-white flex flex-col w-full shadow-lg border-t border-gray-200 pt-2"
          >
            <div className="flex justify-between items-center px-2 mb-2">
              <div className="flex gap-2">
                <div className="flex">
                  <div className="flex items-center justify-center w-14 h-14 bg-teal-50 text-teal-500 rounded-xl">
                    <i className="fi fi-rr-calendar"></i>
                  </div>
                </div>
                <div className="flex flex-col justify-center text-sm text-gray-600">
                  <span className="font-semibold">Book Appointment for</span>
                  <span className="text-sm">{getCurrentDayName()}, {selectedDate} • {selectedSlotTime}</span>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setSelectedSlot("");
                  setSelectedSlotTime("");
                  setShowBottomButtons(false);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fi fi-rr-cross-small text-lg"></i>
              </motion.button>
            </div>
            <div className="flex items-center gap-5 w-full p-2 pt-0">
              {/* <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 text-sm font-semibold bg-teal-100 text-teal-600 rounded-3xl hover:bg-teal-200"
              >
                <i className="fi fi-rr-comment"></i>
              </motion.button> */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={bookAppointment}
                className="w-full py-4 text-sm font-semibold bg-teal-600 text-white rounded-full hover:bg-teal-700"
              >
                Book Appointment
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SuccessPopup show={showSuccess} message="Appointment booked successfully!" onClose={() => setShowSuccess(false)} />
    </>
  );
};

export default DoctorDetails;