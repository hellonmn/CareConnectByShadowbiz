import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Sidebar from "../layouts/Sidebar"
import doctorContext from "../../../context/doctors/doctorContext";
import { ToastContainer, toast } from "react-toastify";

const MedicalRecordForm = (props) => {
  const [openSection, setOpenSection] = useState("additional");
  const { id } = useParams();
  const context = useContext(doctorContext);
  const { patient, fetchPatient } = context;
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    allergies: "",
    chronicDiseases: "",
    medications: "",
    smoking: false,
    alcohol: false,
    emergencyContacts: [{ name: "", relation: "", phone: "" }],
    doctorVisits: [{ doctor: "", date: "", diagnosis: "", prescription: "" }],
    labReports: [{ testName: "", date: "", result: "", fileUrl: "" }],
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleToggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  // Handle emergency contact changes
  const handleEmergencyContactChange = (index, field, value) => {
    const updatedContacts = [...formData.emergencyContacts];
    updatedContacts[index] = { ...updatedContacts[index], [field]: value };
    setFormData({ ...formData, emergencyContacts: updatedContacts });
  };

  // Add new emergency contact
  const addEmergencyContact = () => {
    setFormData({
      ...formData,
      emergencyContacts: [...formData.emergencyContacts, { name: "", relation: "", phone: "" }]
    });
  };

  // Remove emergency contact
  const removeEmergencyContact = (index) => {
    const updatedContacts = [...formData.emergencyContacts];
    updatedContacts.splice(index, 1);
    setFormData({ ...formData, emergencyContacts: updatedContacts });
  };

  // Handle doctor visit changes
  const handleDoctorVisitChange = (index, field, value) => {
    const updatedVisits = [...formData.doctorVisits];
    updatedVisits[index] = { ...updatedVisits[index], [field]: value };
    setFormData({ ...formData, doctorVisits: updatedVisits });
  };

  // Add new doctor visit
  const addDoctorVisit = () => {
    setFormData({
      ...formData,
      doctorVisits: [...formData.doctorVisits, { doctor: "", date: "", diagnosis: "", prescription: "" }]
    });
  };

  // Remove doctor visit
  const removeDoctorVisit = (index) => {
    const updatedVisits = [...formData.doctorVisits];
    updatedVisits.splice(index, 1);
    setFormData({ ...formData, doctorVisits: updatedVisits });
  };

  // Handle lab report changes
  const handleLabReportChange = (index, field, value) => {
    const updatedReports = [...formData.labReports];
    updatedReports[index] = { ...updatedReports[index], [field]: value };
    setFormData({ ...formData, labReports: updatedReports });
  };

  // Add new lab report
  const addLabReport = () => {
    setFormData({
      ...formData,
      labReports: [...formData.labReports, { testName: "", date: "", result: "", fileUrl: "" }]
    });
  };

  // Remove lab report
  const removeLabReport = (index) => {
    const updatedReports = [...formData.labReports];
    updatedReports.splice(index, 1);
    setFormData({ ...formData, labReports: updatedReports });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/api/patient/${id}/medicalRecord`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      if (response.ok) {
        toast.success("Medical record saved successfully!");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to save medical record");
    }
  };

  useEffect(() => {
    fetchPatient(id);
  }, [id]); // Fetch patient whenever the id changes

  useEffect(() => {
    if (patient) {
      setFormData((prev) => ({
        ...prev,
        fullName: patient.name || "",
        phone: patient.phone || "",
        dob: patient.dob || "",
        gender: patient.gender || "",
        bloodGroup: patient.bloodGroup || "",
        allergies: patient.allergies || "",
        chronicDiseases: patient.chronicDiseases || "",
        medications: patient.medications || "",
        smoking: patient.smoking || false,
        alcohol: patient.alcohol || false,
        emergencyContacts: patient.emergencyContacts?.length > 0 
          ? patient.emergencyContacts 
          : [{ name: "", relation: "", phone: "" }],
        doctorVisits: patient.doctorVisits?.length > 0 
          ? patient.doctorVisits 
          : [{ doctor: "", date: "", diagnosis: "", prescription: "" }],
        labReports: patient.labReports?.length > 0 
          ? patient.labReports 
          : [{ testName: "", date: "", result: "", fileUrl: "" }],
      }));
    }
  }, [patient]); // Update form data when patient changes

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
                          className="ms-1 text-sm font-medium text-gray-700 hover:text-teal-600 md:ms-2 "
                        >
                          Home
                        </Link>
                      </div>
                    </li>
                    <li>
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
                        <Link
                          to="/admin/doctors/"
                          className="ms-1 text-sm font-medium text-gray-700 hover:text-teal-600 md:ms-2 "
                        >
                          Patient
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
                          href="/"
                          className="ms-1 text-sm font-medium text-teal-600 md:ms-2 "
                        >
                          Edit
                        </a>
                      </div>
                    </li>
                  </ol>
                </nav>
              </div>
              <div className="flex relative">

              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 -mt-6 h-full">
            <div className="flex flex-col bg-gray-100 w-full h-[calc(100vh-136px)] overflow-auto rounded-xl p-5">
              <div className="relative overflow-x-auto sm:rounded-lg">
                <form onSubmit={handleSubmit}>
                  {/* Patient Details Section */}
                  <div className="mb-6">
                    <button
                      type="button"
                      className={`flex justify-between items-center w-full bg-white border border-gray-200 px-4 py-4 font-medium text-left text-gray-700 ${openSection === "patientDetails"
                          ? "rounded-t-lg"
                          : "rounded-lg"
                        } focus:outline-none`}
                      onClick={() => handleToggleSection("patientDetails")}
                    >
                      <span
                        className={`text-${openSection === "patientDetails"
                            ? "teal-500"
                            : "gray-800"
                          } text-left`}
                      >
                        Patient Details
                      </span>
                      <i
                        className={`fi fi-rr-angle-${openSection === "patientDetails" ? "down" : "right"
                          } text-xs text-gray-500`}
                      ></i>
                    </button>
                    {openSection === "patientDetails" && (
                      <div className="px-4 py-3 bg-white border border-gray-200 border-t-0 rounded-b-lg">
                        {/* Patient Name */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            Patient Name
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            placeholder="Enter patient's name"
                          />
                        </div>

                        {/* Phone */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            Phone
                          </label>
                          <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            placeholder="Enter phone number"
                          />
                        </div>

                        {/* DOB */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            DOB
                          </label>
                          <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                          />
                        </div>

                        {/* Gender */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            Gender
                          </label>
                          <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                          >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Lifestyle Section */}
                  <div className="mb-6">
                    <button
                      type="button"
                      className={`flex justify-between items-center w-full bg-white border border-gray-200 px-4 py-4 font-medium text-left text-gray-700 ${openSection === "lifeStyle"
                          ? "rounded-t-lg"
                          : "rounded-lg"
                        } focus:outline-none`}
                      onClick={() => handleToggleSection("lifeStyle")}
                    >
                      <span
                        className={`text-${openSection === "lifeStyle"
                            ? "teal-500"
                            : "gray-800"
                          } text-left`}
                      >
                        Lifestyle
                      </span>
                      <i
                        className={`fi fi-rr-angle-${openSection === "lifeStyle" ? "down" : "right"
                          } text-xs`}
                      />
                    </button>
                    {openSection === "lifeStyle" && (
                      <div className="p-4 bg-white border border-gray-200 border-t-0 rounded-b-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-center">
                            <label className="mr-3 text-base font-semibold text-gray-700">
                              Smoking
                            </label>
                            <input
                              type="checkbox"
                              name="smoking"
                              checked={formData.smoking}
                              onChange={handleChange}
                              className="w-5 h-5 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            />
                          </div>
                          <div className="flex items-center">
                            <label className="mr-3 text-base font-semibold text-gray-700">
                              Alcohol
                            </label>
                            <input
                              type="checkbox"
                              name="alcohol"
                              checked={formData.alcohol}
                              onChange={handleChange}
                              className="w-5 h-5 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Additional Section */}
                  <div className="mb-6">
                    <button
                      type="button"
                      className={`flex justify-between items-center w-full bg-white border border-gray-200 px-4 py-4 font-medium text-left text-gray-700 ${openSection === "additional"
                          ? "rounded-t-lg"
                          : "rounded-lg"
                        } focus:outline-none`}
                      onClick={() => handleToggleSection("additional")}
                    >
                      <span
                        className={`text-${openSection === "additional" ? "teal-500" : "gray-800"
                          } text-left`}
                      >
                        Additional Details
                      </span>
                      <i
                        className={`fi fi-rr-angle-${openSection === "additional" ? "down" : "right"
                          } text-xs text-gray-500`}
                      ></i>
                    </button>
                    {openSection === "additional" && (
                      <div className="px-4 py-3 bg-white border border-gray-200 border-t-0 rounded-b-lg">
                        {/* Blood Group */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            Blood Group
                          </label>
                          <select
                            name="bloodGroup"
                            value={formData.bloodGroup}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                          >
                            <option value="">Select Blood Group</option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                          </select>
                        </div>

                        {/* Allergies */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            Allergies
                          </label>
                          <textarea
                            name="allergies"
                            value={formData.allergies}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            placeholder="List any allergies"
                            rows="3"
                          ></textarea>
                        </div>

                        {/* Chronic Diseases */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            Chronic Diseases
                          </label>
                          <textarea
                            name="chronicDiseases"
                            value={formData.chronicDiseases}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            placeholder="List any chronic diseases"
                            rows="3"
                          ></textarea>
                        </div>

                        {/* Current Medications */}
                        <div className="mb-5">
                          <label className="block mb-2 text-base font-semibold text-gray-700">
                            Current Medications
                          </label>
                          <textarea
                            name="medications"
                            value={formData.medications}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-teal-500 focus:ring-teal-500"
                            placeholder="List current medications"
                            rows="3"
                          ></textarea>
                        </div>

                        {/* Emergency Contacts */}
                        <div className="mb-5">
                          <div className="flex justify-between items-center mb-2">
                            <label className="text-base font-semibold text-gray-700">
                              Emergency Contacts
                            </label>
                            <button
                              type="button"
                              onClick={addEmergencyContact}
                              className="px-3 py-1 text-sm text-white bg-teal-500 rounded-lg hover:bg-teal-600"
                            >
                              Add Contact
                            </button>
                          </div>
                          
                          {formData.emergencyContacts.map((contact, index) => (
                            <div key={index} className="p-4 mb-3 border border-gray-300 rounded-lg">
                              <div className="flex justify-between mb-3">
                                <h4 className="font-medium">Contact #{index + 1}</h4>
                                {formData.emergencyContacts.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => removeEmergencyContact(index)}
                                    className="px-2 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600"
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Name</label>
                                  <input
                                    type="text"
                                    value={contact.name}
                                    onChange={(e) => handleEmergencyContactChange(index, 'name', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="Contact name"
                                  />
                                </div>
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Relation</label>
                                  <input
                                    type="text"
                                    value={contact.relation}
                                    onChange={(e) => handleEmergencyContactChange(index, 'relation', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="Relationship"
                                  />
                                </div>
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Phone</label>
                                  <input
                                    type="text"
                                    value={contact.phone}
                                    onChange={(e) => handleEmergencyContactChange(index, 'phone', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="Phone number"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Doctor Visits */}
                        <div className="mb-5">
                          <div className="flex justify-between items-center mb-2">
                            <label className="text-base font-semibold text-gray-700">
                              Doctor Visits
                            </label>
                            <button
                              type="button"
                              onClick={addDoctorVisit}
                              className="px-3 py-1 text-sm text-white bg-teal-500 rounded-lg hover:bg-teal-600"
                            >
                              Add Visit
                            </button>
                          </div>
                          
                          {formData.doctorVisits.map((visit, index) => (
                            <div key={index} className="p-4 mb-3 border border-gray-300 rounded-lg">
                              <div className="flex justify-between mb-3">
                                <h4 className="font-medium">Visit #{index + 1}</h4>
                                {formData.doctorVisits.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => removeDoctorVisit(index)}
                                    className="px-2 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600"
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Doctor</label>
                                  <input
                                    type="text"
                                    value={visit.doctor}
                                    onChange={(e) => handleDoctorVisitChange(index, 'doctor', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="Doctor name"
                                  />
                                </div>
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Date</label>
                                  <input
                                    type="date"
                                    value={visit.date}
                                    onChange={(e) => handleDoctorVisitChange(index, 'date', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-1 gap-3">
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Diagnosis</label>
                                  <textarea
                                    value={visit.diagnosis}
                                    onChange={(e) => handleDoctorVisitChange(index, 'diagnosis', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="Diagnosis details"
                                    rows="2"
                                  ></textarea>
                                </div>
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Prescription</label>
                                  <textarea
                                    value={visit.prescription}
                                    onChange={(e) => handleDoctorVisitChange(index, 'prescription', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="Prescription details"
                                    rows="2"
                                  ></textarea>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Lab Reports */}
                        <div className="mb-5">
                          <div className="flex justify-between items-center mb-2">
                            <label className="text-base font-semibold text-gray-700">
                              Lab Reports
                            </label>
                            <button
                              type="button"
                              onClick={addLabReport}
                              className="px-3 py-1 text-sm text-white bg-teal-500 rounded-lg hover:bg-teal-600"
                            >
                              Add Report
                            </button>
                          </div>
                          
                          {formData.labReports.map((report, index) => (
                            <div key={index} className="p-4 mb-3 border border-gray-300 rounded-lg">
                              <div className="flex justify-between mb-3">
                                <h4 className="font-medium">Report #{index + 1}</h4>
                                {formData.labReports.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => removeLabReport(index)}
                                    className="px-2 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600"
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Test Name</label>
                                  <input
                                    type="text"
                                    value={report.testName}
                                    onChange={(e) => handleLabReportChange(index, 'testName', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="Name of test"
                                  />
                                </div>
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Date</label>
                                  <input
                                    type="date"
                                    value={report.date}
                                    onChange={(e) => handleLabReportChange(index, 'date', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">Result</label>
                                  <textarea
                                    value={report.result}
                                    onChange={(e) => handleLabReportChange(index, 'result', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="Test results"
                                    rows="2"
                                  ></textarea>
                                </div>
                                <div>
                                  <label className="block mb-1 text-sm font-medium text-gray-700">File URL</label>
                                  <input
                                    type="text"
                                    value={report.fileUrl}
                                    onChange={(e) => handleLabReportChange(index, 'fileUrl', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded shadow-sm focus:border-teal-500 focus:ring-teal-500"
                                    placeholder="URL to file"
                                  />
                                </div>
                                </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end mt-6">
                    <button
                      type="button"
                      className="px-4 py-2 mr-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
                      onClick={() => window.history.back()}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-white bg-teal-500 rounded-lg hover:bg-teal-600"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default MedicalRecordForm;