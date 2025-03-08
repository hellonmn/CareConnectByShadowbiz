import React from "react";

export default function HomeDoctorGrid(props) {
    const {doctor} = props;
  return (
    <div className="flex flex-col items-center justify-between w-36 border rounded-xl h-full p-2">
      <div
        style={{
          // backgroundImage: "url(/doctors/doctor-1.jpg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-200"
      >
        <i className='fi fi-rr-user-md text-4xl text-gray-300'></i>
      </div>
      <div className="flex flex-col">
        <span className="mt-2 text-sm font-semibold">{doctor.doctorName}</span>
        <span className="mt-2 text-xs font-semibold text-gray-300">
        {doctor.speciality}
        </span>
      </div>
      <div className="flex gap-2 mt-2">
        <div className="flex gap-2 text-[10px] bg-teal-50 rounded-full text-teal-500 px-1">
          <i className="fi fi-rr-star not-italic">
            <span className="ml-1">{doctor.rating}</span>
          </i>
        </div>
        <div className="flex w-full gap-2 text-[10px] bg-gray-100 rounded-full text-gray-400 p-1">
          <i className="fi fi-rr-marker not-italic text-nowrap">
            <span className="ml-1">{doctor.distance}</span>
          </i>
        </div>
      </div>
    </div>
  );
}
