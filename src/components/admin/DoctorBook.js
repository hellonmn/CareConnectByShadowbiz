import React, { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import LoadingDoctorDetails from "../LoadingDoctorDetails";

const DoctorDetails = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]); // To store booked slots
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [slotConfig, setSlotConfig] = useState([]);
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const backendApiUrl = "http://localhost:5000"

  // Create a ref for date buttons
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
          "auth-token":
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjcwMGViZWE3ZTE0MDJiNTE0YmUwNzlkIn0sImlhdCI6MTcyODExNDU2N30.3_5KSgvhVHStzB8CRUPf9xCqxUM4FwWS7AT6aL6MmF0",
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
            "auth-token":
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjcwMGViZWE3ZTE0MDJiNTE0YmUwNzlkIn0sImlhdCI6MTcyODExNDU2N30.3_5KSgvhVHStzB8CRUPf9xCqxUM4FwWS7AT6aL6MmF0",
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
  }, [id]);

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
      const appointmentDate = `${today.getFullYear()}-${
        today.getMonth() + 1
      }-${selectedDate}`;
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
    }
  }, [selectedDate, slotConfig]);

  useEffect(() => {
    const selectedButtonRef = dateButtonRefs.current[selectedDate - 1]; // selectedDate - 1 to get the correct index

    if (selectedButtonRef) {
      selectedButtonRef.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedDate]);

  const isSlotBooked = (slotStart) => {
    return bookedSlots.some((bookedSlot) => bookedSlot.time === slotStart);
  };

  const handleSlotChange = (event) => {
    const selectedValue = event.target.value;
    const slotId = event.target.dataset.slotid;
    setSelectedSlot(selectedValue);
    setSelectedSlotId(slotId);
  };

  const handleDateClick = (day) => {
    setSelectedDate(day);
    setSelectedSlot("");
  };

  const bookAppointment = async () => {
    if (selectedSlot) {
      const [slotStart] = selectedSlot.split(" - ");
      const today = new Date();
      const appointmentDate = `${today.getFullYear()}-${
        today.getMonth() + 1
      }-${String(selectedDate).padStart(2, "0")}`;
      const payload = {
        date: appointmentDate,
        time: slotStart,
        slotId: selectedSlotId,
        doctorId: id,
      };
      console.log(payload);
      try {
        const response = await fetch(
          `${backendApiUrl}/api/appointments/book`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "auth-token":
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjcwMGViZWE3ZTE0MDJiNTE0YmUwNzlkIn0sImlhdCI6MTcyODExNDU2N30.3_5KSgvhVHStzB8CRUPf9xCqxUM4FwWS7AT6aL6MmF0",
            },
            body: JSON.stringify(payload),
          }
        );
        if (response.ok) {
          alert("Appointment booked successfully!");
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

  return (
    <div className="p-4 min-h-screen max-w-lg mx-auto">
        <div className="fixed bg-white top-0 left-0 p-4 w-full flex justify-between items-center text-lg font-semibold mb-4">
        <Link to="/" className="flex gap-3 items-center">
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
        <div className="p-2 flex items-center w-full">
          <div className="w-24 h-24 bg-slate-200 rounded-xl mr-4"></div>
          <div className="w-4/6 flex flex-col gap-2">
          <div className="flex flex-col items-center gap-1">
            <h1 className="w-full text-xl font-bold">{doctor.doctorName}</h1>
            <span className="w-full text-sm text-gray-400 ">Cardiologist</span>
          </div>
          <div className="flex gap-2 mt-2">
                <div className="flex gap-2 text-[15px] bg-teal-50 rounded-full text-teal-500 px-2 py-1 w-fit">
                    <i className="fi fi-rr-star not-italic"><span className="ml-1">{doctor.rating}</span></i>
                </div>
                <div className="flex gap-2 text-[15px] bg-gray-100 rounded-full text-gray-400 px-2 py-1 w-fit">
                    <i className="fi fi-rr-marker not-italic text-nowrap"><span className="ml-1">500m</span></i>
                </div>
              </div>
          </div>
        </div>

        <div className="mt-4">
      <h1 className="w-full text-xl font-bold">About</h1>
            <p className="w-full mt-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Et inventore ad cum cupiditate eius asperiores, provident dolorum aut corrupti nam nemo accusamus deleniti dolore. Vitae delectus natus repellat corporis soluta.
            </p>
      </div>
      </div>

      
<div className="flex flex-col">
    
      {/* <h3 className="text-xl font-bold mb-4 mt-8">Available Dates</h3> */}
      <div className="flex justify-between gap-3 mb-4 overflow-x-scroll mt-8">
        <div className="flex justify-between gap-3 mb-4 overflow-x-scroll">
          {daysInMonth.map((day, index) => {
            const dayIndex = (today.getDay() + index) % 7;
            return (
              <div key={day} className="flex flex-col items-center">
                <button
                  ref={(el) => (dateButtonRefs.current[index + 400] = el)}
                  className={`flex flex-col items-center justify-center py-4 w-16 rounded-3xl transition-colors duration-300 ${
                    selectedDate === day
                      ? "bg-teal-600 text-gray-200"
                      : "bg-gray-200 text-gray-700 hover:bg-teal-100"
                  }`}
                  onClick={() => handleDateClick(day)}
                >
                  <span className="">{dayNames[dayIndex]}</span>
                  <span
                    className={`text-xl font-bold ${
                      selectedDate === day ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {day}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
</div>

      {/* <h3 className="text-xl font-bold mb-4">Available Slots</h3> */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        {availableSlots.length > 0 ? (
          availableSlots.map((slot, index) => (
            <label
              key={index}
              className={`block text-lg p-4 text-center rounded-3xl cursor-pointer border border-teal-200 ${
                selectedSlot === `${slot.slotStart} - ${slot.slotEnd}`
                  ? "bg-teal-600 text-white border-teal-600"
                  : "bg-transparent text-gray-700"
              } ${
                isSlotBooked(slot.slotStart)
                  ? "bg-cyan-50 text-teal-500 cursor-not-allowed"
                  : ""
              }`}
            >
              <input
                type="radio"
                name="slot"
                value={`${slot.slotStart} - ${slot.slotEnd}`}
                data-slotid={slot.slotId}
                checked={selectedSlot === `${slot.slotStart} - ${slot.slotEnd}`}
                onChange={handleSlotChange}
                className="sr-only"
                disabled={isSlotBooked(slot.slotStart)}
              />
              {slot.slotStart} - {slot.slotEnd}
            </label>
          ))
        ) : (
          <p className="text-gray-600">No available slots.</p>
        )}
      </div>

      <div className="fixed bottom-0 px-4 left-0 bg-white flex items-center gap-5 w-full">
        <button
          className="my-2 w-20 h-16 py-4 text-2xl font-semibold bg-teal-100 text-teal-600 rounded-3xl hover:bg-teal-700"
        >
          <i className="fi fi-rr-comment"></i>
        </button>
        <button
          onClick={bookAppointment}
          className="my-2 w-full py-4 text-lg font-semibold bg-teal-600 text-white rounded-full hover:bg-teal-700"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DoctorDetails;
