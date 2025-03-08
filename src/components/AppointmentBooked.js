import React, {useContext} from 'react'
import doctorContext from '../context/doctors/doctorContext'
import DoctorState from '../context/doctors/DoctorState';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

export default function AppointmentBooked() {
const a = useContext(doctorContext);
  return (
    <>
    <div className="App w-screen h-[calc(100vh-80px)] overflow-y-auto overflow-x-hidden">
      <div className="w-full flex justify-between items-center px-5 mt-5 gap-10 text-slate-800">
        <h1 className="text-xl font-semibold text-left">
          Booked Appointments
        </h1>
        <div className="flex items-center justify-center">
          <i className="fi fi-rr-bell text-xl"></i>
        </div>
      </div>
      <div className="flex px-5 mt-3 w-full relative">
        <i className="fi fi-rr-search absolute ml-4 top-3 text-gray-400"></i>
        <input
          type="search"
          className="bg-gray-100 rounded-full w-full h-10 pl-10 outline-none text-xs pr-5"
          placeholder="Search appointments..."
          />
      </div>

      {/* Doctors List */}
      <div className="px-5 mt-6 w-screen">
        
        <div className="flex flex-col gap-3 mt-4 w-full">
          {/* Column 1 */}
          <div className="flex items-center gap-2 w-full border rounded-xl h-full p-2">
            <div style={{backgroundImage: "url(/doctors/doctor-1.jpg)", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center"}} className="flex w-12 h-12 rounded-full bg-gray-200"></div>
            <div className="flex items-center justify-between w-[calc(100%-48px)]">
              
            <div className="flex flex-col">
              <span className="mt-2 text-sm font-semibold">Dr. Meenal Gard</span>
              <span className="mt-2 text-xs font-semibold text-gray-300">Cardiologist</span>
            </div>
            <div className="flex gap-2">
              <div className="flex gap-2 text-[12px] bg-orange-50 rounded-full text-orange-500 px-1">
                <i className="fi fi-rr-clock not-italic"><span className="ml-1">Pending</span></i>
              </div>
            </div>
            </div>
          </div>
          
          {/* Column 2 */}
          <div className="flex items-center gap-2 w-full border rounded-xl h-full p-2">
            <div style={{backgroundImage: "url(/doctors/doctor-2.jpg)", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center"}} className="flex w-12 h-12 rounded-full bg-gray-200"></div>
            <div className="flex items-center justify-between w-[calc(100%-48px)]">
              
            <div className="flex flex-col">
              <span className="mt-2 text-sm font-semibold">Dr. Palak Ola</span>
              <span className="mt-2 text-xs font-semibold text-gray-300">Cardiologist</span>
            </div>
            <div className="flex gap-2">
              <div className="flex gap-2 text-[12px] bg-green-50 rounded-full text-green-500 px-1">
                <i className="fi fi-rr-progress-complete not-italic"><span className="ml-1">Confirmed</span></i>
              </div>
            </div>
            </div>
          </div>
          
          {/* Column 2 */}
          <div className="flex items-center gap-2 w-full border rounded-xl h-full p-2">
            <div style={{backgroundImage: "url(/doctors/doctor-4.png)", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center"}} className="flex w-12 h-12 rounded-full bg-gray-200"></div>
            <div className="flex items-center justify-between w-[calc(100%-48px)]">
              
            <div className="flex flex-col">
              <span className="mt-2 text-sm font-semibold">Dr. Rakesh Jain</span>
              <span className="mt-2 text-xs font-semibold text-gray-300">Cardiologist</span>
            </div>
            <div className="flex gap-2">
              <div className="flex gap-2 text-[12px] bg-indigo-50 rounded-full text-indigo-500 px-1">
                <i className="fi fi-rr-completed not-italic"><span className="ml-1">Completed</span></i>
              </div>
            </div>
            </div>
          </div>

        </div>
      </div>
      
    </div>
    
    <Navbar/>
    </>
  )
}
