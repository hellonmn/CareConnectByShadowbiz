import React, { useState, useEffect, useContext } from 'react';
import doctorContext from "../../../context/doctors/doctorContext";
import Sidebar from '../layouts/Sidebar';
import { Link } from 'react-router-dom';
import { Search, Filter, MapPin, Phone, Clock, User, Ambulance, AlertTriangle } from 'lucide-react';
import moment from "moment";


export default function SosRequests() {

    const context = useContext(doctorContext);
    const { sos, fetchSos } = context;
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [filterStatus, setFilterStatus] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");


    const filteredRequests = sos.filter(request => {
        const matchesStatus = filterStatus === "all" || request.status === filterStatus;
        const matchesSearch = request.patient.name.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesStatus && matchesSearch;
    });
    useEffect(() => {
        // Fetch doctors on component mount
        fetchSos();
    }, []);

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
                                                    className="ms-1 text-sm font-medium text-gray-700 hover:text-teal-600 md:ms-2"
                                                >
                                                    Home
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
                                                <span className="ms-1 text-sm font-medium text-teal-600 md:ms-2">
                                                    SOS Requests
                                                </span>
                                            </div>
                                        </li>
                                    </ol>
                                </nav>
                            </div>
                            <div className="flex gap-3">
                                <Link
                                    to="create"
                                    className="bg-teal-600 text-white px-5 py-2 rounded-full hover:bg-teal-700 transition-all flex items-center gap-2"
                                >
                                    <AlertTriangle size={16} />
                                    Create SOS Request
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 p-6 -mt-6 h-full">
                        <div className="flex flex-col bg-gray-100 w-full h-[calc(100vh-136px)] overflow-hidden rounded-xl">
                            <div className="grid grid-cols-12 h-full gap-4 p-4">

                                <div className="col-span-4 bg-white rounded-xl shadow overflow-hidden flex flex-col">
                                    <div className="header h-16 flex justify-between items-center px-5 border-b">
                                        <div className="flex">
                                            <span className="text-lg text-gray-800 font-semibold">
                                                SOS Requests
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <select
                                                className="p-2 border rounded-lg text-sm"
                                                value={filterStatus}
                                                onChange={(e) => setFilterStatus(e.target.value)}
                                            >
                                                <option value="all">All Statuses</option>
                                                <option value="active">Active</option>
                                                <option value="pending">Pending</option>
                                                <option value="completed">Completed</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="p-3 border-b">
                                        <div className="relative">
                                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                                <Search size={16} className="text-gray-500" />
                                            </div>
                                            <input
                                                type="text"
                                                className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-teal-500 focus:border-teal-500"
                                                placeholder="Search requests..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="overflow-y-auto flex-grow">
                                        {filteredRequests.length === 0 ? (
                                            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                                                <AlertTriangle size={32} />
                                                <p className="mt-2">No SOS requests found</p>
                                            </div>
                                        ) : (
                                            filteredRequests.map(request => (
                                                <div
                                                    key={request.id}
                                                    className={`border-b p-4 cursor-pointer hover:bg-gray-50 ${selectedRequest?.id === request.id ? 'bg-teal-50 border-l-4 border-l-teal-600' : ''}`}
                                                    onClick={() => setSelectedRequest(request)}
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h3 className="font-medium text-gray-900">{request.patient.name}</h3>
                                                            <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">

                                                                <Clock size={14} className="mr-1" />
                                                                <span className="truncate max-w-xs">{moment(request.createdAt).format("dddd, DD MMM, hh:mm A")}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-col gap-2">
                                                            <div className={`text-xs font-medium px-2 py-1 rounded-full ${request.status === 'active' ? 'bg-green-100 text-green-800' :
                                                                request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                    'bg-gray-100 text-gray-800'
                                                                }`}>
                                                                {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                                            </div>
                                                            <div className="flex">
                                                                <a className='px-4 py-2 bg-teal-500 rounded-xl text-white' href={`https://www.google.com/maps?q=${request.latitude},${request.longitude}`}>Navigate</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mt-2 flex justify-between">
                                                        <div className="flex items-center text-xs text-gray-500">
                                                            <MapPin size={14} />
                                                            {request.location}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}