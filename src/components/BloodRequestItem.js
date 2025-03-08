import React from 'react'

export default function BloodRequestItem(props) {
    const {bloodRequest} = props;
  return (
    <div className="space-y-4 mt-8">
        <div key={bloodRequest.id} className="border border-gray-100 rounded-lg p-2 flex items-center">
            <div
              src={bloodRequest.patient_name}
              alt={bloodRequest.patient_name}
              className="flex items-center justify-center w-16 h-16 bg-green-50 rounded-xl object-cover mr-4"
            >
              <span className='text-lg text-teal-500'>{bloodRequest.blood_group}</span>
            </div>
            <div>
              <h2 className="text-gray-700 font-bold">Request for {bloodRequest.blood_group}</h2>
              <p className="text-gray-400 text-xs">Patient name: {bloodRequest.patient_name}</p>
            </div>
          </div>
      </div>
  )
}
