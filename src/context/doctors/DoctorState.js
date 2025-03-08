import DoctorContext from "./doctorContext.js";
import { useState } from "react";

const DoctorState = (props) => {
  const doctorInitial = [];
  const sosInitial = [];
  const bloodRequestInitial = [];
  const doctorsDetailsInitial = [];
  const loadingInitial = true;
  const [loading, setLoading] = useState(loadingInitial);
  const [doctors, setDoctors] = useState(doctorInitial);
  const [patient, setPatient] = useState(doctorInitial);
  const [sos, setSos] = useState(sosInitial);
  const [appointmentsHp, setAppointmentsHp] = useState([]);
  const [bloodRequests, setBloodRequests] = useState(bloodRequestInitial);
  const [doctorsDetails, setDoctorsDetails] = useState(doctorsDetailsInitial);
  const backendApiUrl = `${process.env.REACT_APP_BACKEND_URL}`;

  const fetchDoctors = async () => {
    try {
      console.log("Fetching...");
      setLoading(true);
      let url = `${backendApiUrl}/api/doctors/getalldoctors`;
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData);
      
      // Update state with the fetched doctors
      setLoading(false);
      setDoctors(parsedData);
      console.log("Fetching done");
    } catch (error) {
      console.error("Error fetching doctors: ", error);
    }
  };

  const fetchSos = async () => {
    try {
      console.log("Fetching...");
      setLoading(true);
      let url = `${backendApiUrl}/api/sos/getAll`;
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData);
      
      // Update state with the fetched doctors
      setLoading(false);
      setSos(parsedData);
      console.log("Fetching done");
    } catch (error) {
      console.error("Error fetching sos: ", error);
    }
  };

  const fetchPatient = async (id) => {
    try {
      console.log("Fetching...");
      setLoading(true);
      let url = `${backendApiUrl}/api/patient/${id}`;
      let data = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("authToken"),
        },
      });
      let parsedData = await data.json();
      console.log(parsedData);
      
      // Update state with the fetched doctors
      setLoading(false);
      setPatient(parsedData);
      console.log("Fetching done");
    } catch (error) {
      console.error("Error fetching patient: ", error);
    }
  };

  const fetchDoctorsHospital = async () => {
    try {
      console.log("Fetching...");
      setLoading(true);
      let url = `${backendApiUrl}/api/doctors/hospital/get`;
      let data = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("authToken"), //using tokens for authentication
        },
      });
      let parsedData = await data.json();
      console.log(parsedData);
      
      // Update state with the fetched doctors
      setLoading(false);
      setAppointmentsHp(parsedData);
      console.log("Fetching done");
    } catch (error) {
      console.error("Error fetching doctors: ", error);
    }
  };

  const fetchDoctorsDetails = async () => {
    try {
      console.log("Fetching...");
      setLoading(true);
      let url = `${backendApiUrl}/api/doctors/getalldoctors`;
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData);
      
      // Update state with the fetched doctors
      setLoading(false);
      setDoctors(parsedData);
      console.log("Fetching done");
    } catch (error) {
      console.error("Error fetching doctors: ", error);
    }
  };

  const fetchBloodRequests = async () => {
    try {
      console.log("Fetching...");
      setLoading(true);
      let url = `${backendApiUrl}/api/bloodRequest/getallrequests`;
      let data = await fetch(url,{
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("authToken"), //using tokens for authentication
        },
      });
      let parsedData = await data.json();
      console.log(parsedData);
      
      // Update state with the fetched doctors
      setLoading(false);
      setBloodRequests(parsedData);
      console.log("Fetching done");
    } catch (error) {
      console.error("Error fetching doctors: ", error);
    }
  };

  const deleteDoctor = async (id) => {
    try {
      console.log("Deleting doctor...");
      setLoading(true);
  
      let url = `${backendApiUrl}/api/doctors/delete/${id}`;
      let response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("authToken"), //using tokens for authentication
        },
      });
  
      if (!response.ok) {
        throw new Error("Failed to delete the doctor");
      }
  
      const result = await response.json();
      console.log(result);
  
      // Update the state by removing the deleted doctor
      setDoctors(doctors.filter((doctor) => doctor._id !== id));
  
      setLoading(false);
      console.log("Doctor deleted successfully");
    } catch (error) {
      setLoading(false);
      console.error("Error deleting doctor: ", error);
    }
  };

  const handleAppointmentDelete = async (id) => {
    try {
      console.log("Deleting appointment...");
  
      let url = `${backendApiUrl}/api/appointments/delete/${id}`;
      let response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("authToken"), //using tokens for authentication
        },
      });
  
      if (!response.ok) {
        throw new Error("Failed to delete the appointment");
      }
  
      const result = await response.json();
      console.log(result);
  
      setAppointmentsHp(appointmentsHp.filter((appointmentHp) => appointmentHp._id !== id));
      console.log("Appointment deleted successfully");
    } catch (error) {
      console.error("Error deleting appointment: ", error);
    }
  };

  const fetchAppointmentsForHospital = async () => {
    try {
      console.log("Fetching appointments...");
      setLoading(true);
  
      let url = `${backendApiUrl}/api/appointments/hospital`;
      let response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("authToken"), //using tokens for authentication
        },
      });
  
      if (!response.ok) {
        throw new Error("Failed to fetch appointments");
      }
  
      const result = await response.json();
      console.log(result);
  
      // Update the state by removing the deleted doctor
      setAppointmentsHp(result)
      console.log("Fetched successfully");
    } catch (error) {
      setLoading(false);
      console.error("Error fetching appointments: ", error);
    }
  };

  

  return (
    <DoctorContext.Provider value={{ doctors, sos, patient, appointmentsHp, bloodRequests, doctorsDetails, setPatient, setBloodRequests, deleteDoctor, setDoctors, setSos, fetchDoctors, fetchPatient, fetchSos, fetchDoctorsHospital, fetchAppointmentsForHospital, handleAppointmentDelete, fetchBloodRequests, fetchDoctorsDetails, loading }}>
      {props.children}
    </DoctorContext.Provider>
  );
};

export default DoctorState;
