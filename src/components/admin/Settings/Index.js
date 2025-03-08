import React, { useState } from "react";
import Sidebar from "../layouts/Sidebar";
import { Link } from "react-router-dom";

export default function Settings() {
  // Example state for storing settings
  const [generalSettings, setGeneralSettings] = useState({
    hospitalName: "Apex Hospital, Jaipur",
    address: "123 Street, Jaipur",
    contactNumber: "+91 1234567890",
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
  });

  const [userManagement, setUserManagement] = useState([
    { id: 1, name: "Admin", role: "Administrator" },
    { id: 2, name: "Dr. John Doe", role: "Doctor" },
  ]);

  // Handlers for updating settings
  const handleGeneralSettingsChange = (e) => {
    const { name, value } = e.target;
    setGeneralSettings({ ...generalSettings, [name]: value });
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings({ ...notificationSettings, [name]: checked });
  };

  const handleSaveGeneralSettings = () => {
    // Save logic for general settings
    console.log("General Settings Saved", generalSettings);
  };

  const handleSaveNotificationSettings = () => {
    // Save logic for notification settings
    console.log("Notification Settings Saved", notificationSettings);
  };

  return (
    <div className="flex flex-col pl-64 h-screen bg-white">
      {/* Sidebar */}
      <Sidebar />

      <div className="flex flex-col w-full">
        {/* Header */}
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
                        className="ms-1 text-sm font-medium text-gray-700 hover:text-teal-600 md:ms-2 "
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
                      <a
                        href="#"
                        className="ms-1 text-sm font-medium text-teal-600 md:ms-2 "
                      >
                        Patients
                      </a>
                    </div>
                  </li>
                </ol>
              </nav>
            </div>
            <div className="flex relative"></div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 -mt-6 h-full">
            <div className="flex flex-col bg-gray-100 w-full h-[calc(100vh-136px)] overflow-auto rounded-xl p-5">
          {/* General Settings */}
          <div className="bg-white p-6 mb-6 rounded-xl border">
            <h3 className="text-xl font-semibold mb-4">General Settings</h3>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-gray-700">Hospital Name</label>
                <input
                  type="text"
                  name="hospitalName"
                  value={generalSettings.hospitalName}
                  onChange={handleGeneralSettingsChange}
                  className="border border-gray-200 px-4 py-2 rounded-lg mt-1"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-gray-700">Address</label>
                <input
                  type="text"
                  name="address"
                  value={generalSettings.address}
                  onChange={handleGeneralSettingsChange}
                  className="border border-gray-200 px-4 py-2 rounded-lg mt-1"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-gray-700">Contact Number</label>
                <input
                  type="text"
                  name="contactNumber"
                  value={generalSettings.contactNumber}
                  onChange={handleGeneralSettingsChange}
                  className="border border-gray-200 px-4 py-2 rounded-lg mt-1"
                />
              </div>

              <div className="flex items-center justify-end">
                <button
                  className="bg-teal-500 text-white px-4 py-2 rounded-lg mt-4"
                  onClick={handleSaveGeneralSettings}
                >
                  Save
                </button>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white p-6 mb-6 rounded-xl border">
            <h3 className="text-xl font-semibold mb-4">
              Notification Settings
            </h3>
            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={notificationSettings.emailNotifications}
                onChange={handleNotificationChange}
              />
              <label className="text-gray-700">Email Notifications</label>
            </div>

            <div className="flex items-center gap-4 mt-4">
              <input
                type="checkbox"
                name="smsNotifications"
                checked={notificationSettings.smsNotifications}
                onChange={handleNotificationChange}
              />
              <label className="text-gray-700">SMS Notifications</label>
            </div>

            <div className="flex items-center justify-end">
                <button
                  className="bg-teal-500 text-white px-4 py-2 rounded-lg mt-4"
                  onClick={handleSaveNotificationSettings}
                >
                  Save
                </button>
              </div>
          </div>

          {/* User Management */}
          <div className="bg-white p-6 rounded-xl border">
            <h3 className="text-xl font-semibold mb-4">User Management</h3>
            <div className="flex flex-col gap-4">
              {userManagement.map((user) => (
                <div
                  key={user.id}
                  className="flex justify-between items-center py-2 bg-cyan-50 border border-teal-100 rounded-xl px-3"
                >
                  <span>
                    {user.name} - {user.role}
                  </span>
                  <button className="bg-red-500 text-white px-4 py-1 rounded-lg">
                    Remove
                  </button>
                </div>
              ))}
               <div className="flex items-center justify-end">
                <button
                  className="bg-teal-500 text-white px-4 py-2 rounded-lg mt-4"
                >
                  Add new user
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
