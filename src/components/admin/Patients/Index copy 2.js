import React, { useEffect, useContext } from "react";
import doctorContext from "../../../context/doctors/doctorContext";
import Header from "../layouts/Header";
import Sidebar from "../layouts/Sidebar";
import DoctorItem from "../components/DoctorItem";
import { Link } from "react-router-dom";

export default function Index() {
  const context = useContext(doctorContext);
  const { doctors, fetchDoctors, loading } = context;

  useEffect(() => {
    // Fetch doctors on component mount
    fetchDoctors();
  }, []);

  return (
    <>
      <div className="flex flex-col pl-64 h-screen bg-gray-200">
        {/* Sidebar */}
        <Sidebar />
        <div className="flex flex-col">
          <Header
            title="Doctors"
            isButton="true"
            createBtnLink="/admin/doctors/create"
          />

          {/* Main Content */}
          <div className="flex-1 p-6">
            <div className="mx-auto flex flex-col gap-2 bg-white p-6 rounded-xl">
              <div className="relative overflow-x-auto sm:rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th scope="col" className="p-4">
                        <div className="flex items-center">
                          <input
                            id="checkbox-all"
                            type="checkbox"
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label for="checkbox-all" className="sr-only">
                            checkbox
                          </label>
                        </div>
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Speciality
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Rating
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Appointments
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctors.map((doctor) => (
                      <tr className="bg-white border-b">
                      <td className="w-4 p-4">
                        <div className="flex items-center">
                          <input
                            id="checkbox-table-1"
                            type="checkbox"
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label for="checkbox-table-1" className="sr-only">
                            checkbox
                          </label>
                        </div>
                      </td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap "
                      >
                        {doctor.doctorName}
                      </th>
                      <td className="px-6 py-4">{doctor.speciality}</td>
                      <td className="px-6 py-4">{doctor.rating}</td>
                      <td className="px-6 py-4">{doctor.rating}</td>
                      <td className="px-6 py-4">
                        <Link
                          to={`/admin/doctors/edit/${doctor._id}`}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                    ))}
                    
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
