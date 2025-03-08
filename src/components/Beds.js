import React from 'react'
import { Link } from 'react-router-dom'

export default function Beds() {
  return (
    <div className="p-4 min-h-screen">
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

      <div className="bg-white mt-8 p-2 w-full flex justify-between items-center text-lg font-semibold">
        <div className="flex gap-3 items-center">
          <span className="text-base">Showing nearest</span>
        </div>
        <div className="flex items-center justify-between gap-2 text-gray-500 border border-gray-200 rounded-full px-4 py-1">
            <span className='text-sm'>Filter</span>
          <i className="fi fi-bs-settings-sliders text-sm"></i>
        </div>
      </div>

      <div className="">
        <div className="border border-gray-100 rounded-lg p-2 flex items-center w-full">
          <div className="relative w-24 h-24 bg-slate-200 rounded-xl mr-4">
            <span className='absolute text-center flex items-center justify-center top-2 right-2 bg-teal-600 font-bold text-white w-6 h-6 text-sm rounded-lg'>45</span>
          </div>
          <div className="w-4/6 flex flex-col gap-1">
            <span className="font-bold text-lg">Available Beds: 45</span>
            <span className="text-sm text-gray-500">Apex Hospital</span>
            <div className="flex gap-1 mt-2">
                <div className="flex gap-2 text-[10px] bg-teal-50 rounded-full text-teal-500 px-2 py-1 w-fit">
                    <i className="fi fi-rr-star not-italic"><span className="ml-1">4.5</span></i>
                </div>
                <div className="flex gap-2 text-[10px] bg-gray-100 rounded-full text-gray-400 px-2 py-1 w-fit">
                    <i className="fi fi-rr-marker not-italic text-nowrap"><span className="ml-1">800m</span></i>
                </div>
              </div>
          </div>
        </div>
      </div>

      <div className="p-2">
        <div className="border border-gray-100 rounded-lg p-2 flex items-center w-full">
          <div className="relative w-24 h-24 bg-slate-200 rounded-xl mr-4">
            <span className='absolute text-center flex items-center justify-center top-2 right-2 bg-teal-600 font-bold text-white w-6 h-6 text-sm rounded-lg'>20</span>
          </div>
          <div className="w-4/6 flex flex-col gap-1">
            <span className="font-bold text-lg">Available Beds: 20</span>
            <span className="text-sm text-gray-500">Rungta Hospital</span>
            <div className="flex gap-1 mt-2">
                <div className="flex gap-2 text-[10px] bg-teal-50 rounded-full text-teal-500 px-2 py-1 w-fit">
                    <i className="fi fi-rr-star not-italic"><span className="ml-1">4.5</span></i>
                </div>
                <div className="flex gap-2 text-[10px] bg-gray-100 rounded-full text-gray-400 px-2 py-1 w-fit">
                    <i className="fi fi-rr-marker not-italic text-nowrap"><span className="ml-1">800m</span></i>
                </div>
              </div>
          </div>
        </div>
      </div>

      <div className="p-2">
        <div className="border border-gray-100 rounded-lg p-2 flex items-center w-full">
          <div className="relative w-24 h-24 bg-slate-200 rounded-xl mr-4">
            <span className='absolute text-center flex items-center justify-center top-2 right-2 bg-teal-600 font-bold text-white w-6 h-6 text-sm rounded-lg'>12</span>
          </div>
          <div className="w-4/6 flex flex-col gap-1">
            <span className="font-bold text-lg">Available Beds: 12</span>
            <span className="text-sm text-gray-500">CK Birla Hospital</span>
            <div className="flex gap-1 mt-2">
                <div className="flex gap-2 text-[10px] bg-teal-50 rounded-full text-teal-500 px-2 py-1 w-fit">
                    <i className="fi fi-rr-star not-italic"><span className="ml-1">4.5</span></i>
                </div>
                <div className="flex gap-2 text-[10px] bg-gray-100 rounded-full text-gray-400 px-2 py-1 w-fit">
                    <i className="fi fi-rr-marker not-italic text-nowrap"><span className="ml-1">800m</span></i>
                </div>
              </div>
          </div>
        </div>
      </div>


    </div>
  )
}
