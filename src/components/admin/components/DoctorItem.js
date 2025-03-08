import React from 'react'
import { Link } from 'react-router-dom';

export default function DoctorItem(props) {
    const {doctor} = props;
  return (
    <Link to={`/admin/doctors/edit/${doctor._id}`} className="space-y-4 mt-4 hover:bg-teal-50 group rounded-xl">
        <div key={doctor.id} className="border border-gray-100 rounded-lg p-2 flex items-center">
          <div className="flex w-full">
            <div
              src={doctor.image}
              alt={doctor.doctorName}
              className="w-16 h-16 bg-gray-100 rounded-xl object-cover mr-4"
            ></div>
            <div className='flex flex-col justify-center'>
              <h2 className="text-gray-700 font-bold group-hover:text-teal-600">{doctor.doctorName}</h2>
              <p className="text-gray-400 text-xs">{doctor.specialty}</p>
            </div>
          </div>
          <div className="flex">
            <button className='hidden w-8 h-8 rounded-xl bg-red-100 text-red-500 hover:bg-red-500 hover:text-white group-hover:block'>
              <i className='fi fi-rr-trash'></i>
            </button>
          </div>
          </div>
      </Link>
  )
}
