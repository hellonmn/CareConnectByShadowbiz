import React from 'react'
import { Link } from 'react-router-dom';

export default function DoctorItem(props) {
    const {doctor} = props;
  return (
    <Link to={`/doctordetails/${doctor._id}`} className="space-y-4 mt-4">
        <div key={doctor.id} className="border border-gray-100 rounded-lg p-2 flex items-center">
            <div
              src={doctor.image}
              alt={doctor.doctorName}
              className="flex items-center justify-center w-24 h-24 bg-gray-100 rounded-xl object-cover mr-4"
            >
              <i className='fi fi-rr-user-md text-6xl text-gray-300'></i>
            </div>
            <div>
              <h2 className="text-gray-700 font-bold">{doctor.doctorName}</h2>
              <p className="text-gray-400 text-xs">{doctor.specialization}</p>
              <div className="flex flex-col gap-1 mt-2">
                <div className="flex gap-2 text-[10px] bg-teal-50 rounded-full text-teal-500 px-2 py-1 w-fit">
                    <i className="fi fi-rr-star not-italic"><span className="ml-1">{doctor.rating}</span></i>
                </div>
                <div className="flex gap-2 text-[10px] bg-gray-100 rounded-full text-gray-400 px-2 py-1 w-fit">
                    <i className="fi fi-rr-marker not-italic text-nowrap"><span className="ml-1">{doctor.distance}</span></i>
                </div>
              </div>
            </div>
          </div>
      </Link>
  )
}
