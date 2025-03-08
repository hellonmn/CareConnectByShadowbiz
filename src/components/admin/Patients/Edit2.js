import { useContext, useEffect, useState } from "react";
import doctorContext from "../../../context/doctors/doctorContext";
import { useParams } from "react-router-dom";

const MedicalRecordForm = ({ onSubmit }) => {
  const { id } = useParams();
  const context = useContext(doctorContext);
    const { patient, fetchPatient } = context;
    const [formData, setFormData] = useState({
        fullName: patient.name,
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
          alert("Medical record saved successfully!");
        } else {
          alert(result.message);
        }
      } catch (error) {
        console.error("Error submitting form:", error);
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
              dob: patient.dob || "",
              gender: patient.gender || "",
              bloodGroup: patient.bloodGroup || "",
              allergies: patient.allergies || "",
              chronicDiseases: patient.chronicDiseases || "",
              medications: patient.medications || "",
              smoking: patient.smoking || false,
              alcohol: patient.alcohol || false,
              emergencyContacts: patient.emergencyContacts || [{ name: "", relation: "", phone: "" }],
              doctorVisits: patient.doctorVisits || [{ doctor: "", date: "", diagnosis: "", prescription: "" }],
              labReports: patient.labReports || [{ testName: "", date: "", result: "", fileUrl: "" }],
          }));
      }
  }, [patient]); // Update form data when patient changes
  

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-xl font-bold mb-4">Medical Record Form</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Full Name</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full border rounded p-2" required />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium">Date of Birth</label>
                        <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full border rounded p-2" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Gender</label>
                        <select name="gender" value={formData.gender} onChange={handleChange} className="w-full border rounded p-2" required>
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium">Blood Group</label>
                    <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="w-full border rounded p-2" required>
                        <option value="">Select</option>
                        {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                            <option key={bg} value={bg}>{bg}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium">Allergies (comma-separated)</label>
                    <input type="text" name="allergies" value={formData.allergies} onChange={handleChange} className="w-full border rounded p-2" />
                </div>

                <div>
                    <label className="block text-sm font-medium">Chronic Diseases (comma-separated)</label>
                    <input type="text" name="chronicDiseases" value={formData.chronicDiseases} onChange={handleChange} className="w-full border rounded p-2" />
                </div>

                <div>
                    <label className="block text-sm font-medium">Current Medications (comma-separated)</label>
                    <input type="text" name="medications" value={formData.medications} onChange={handleChange} className="w-full border rounded p-2" />
                </div>

                <div className="flex items-center space-x-4">
                    <label className="flex items-center space-x-2">
                        <input type="checkbox" name="smoking" checked={formData.smoking} onChange={handleChange} />
                        <span>Smoking</span>
                    </label>
                    <label className="flex items-center space-x-2">
                        <input type="checkbox" name="alcohol" checked={formData.alcohol} onChange={handleChange} />
                        <span>Alcohol</span>
                    </label>
                </div>

                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Submit</button>
            </form>
        </div>
    );
};

export default MedicalRecordForm;