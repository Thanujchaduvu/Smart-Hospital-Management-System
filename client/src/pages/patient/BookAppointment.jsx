import { useCallback, useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../../components/common/Sidebar";
import Navbar from "../../components/common/Navbar";

export default function BookAppointment() {
  const token = localStorage.getItem("token");

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [formData, setFormData] = useState({
    doctor_id: "",
    department_id: "",
    appointment_date: "",
    appointment_time: "",
    reason: "",
  });

  const fetchDoctors = useCallback(async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/doctors`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDoctors(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  const fetchDepartments = useCallback(async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/departments`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDepartments(res.data.departments || []);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  useEffect(() => {
    const start = window.setTimeout(() => {
      fetchDoctors();
      fetchDepartments();
    }, 0);
    return () => window.clearTimeout(start);
  }, [fetchDoctors, fetchDepartments]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
      ...(name === "department_id" ? { doctor_id: "" } : {}),
    }));
  };

  const availableDoctors = formData.department_id
    ? doctors.filter((doctor) => String(doctor.department_id) === formData.department_id)
    : doctors;

  const bookAppointment = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/patient/appointments/book`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Appointment booked successfully!");

      setFormData({
        doctor_id: "",
        department_id: "",
        appointment_date: "",
        appointment_time: "",
        reason: "",
      });

    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
        "Unable to book appointment."
      );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar role="patient" />

      <div className="flex-1">

        <Navbar title="Book Appointment" />

        <div className="p-8">

          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

            <h1 className="text-3xl font-bold mb-8">
              Book Appointment
            </h1>

            <form
              onSubmit={bookAppointment}
              className="grid grid-cols-2 gap-6"
            >

              <div>
                <label htmlFor="booking-department" className="block mb-2 font-medium">
                  Department
                </label>

                <select
                  id="booking-department"
                  name="department_id"
                  value={formData.department_id}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3"
                >
                  <option value="">Select Department</option>

                  {departments.map((dept) => (
                    <option
                      key={dept.id}
                      value={dept.id}
                    >
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="booking-doctor" className="block mb-2 font-medium">
                  Doctor
                </label>

                <select
                  id="booking-doctor"
                  name="doctor_id"
                  value={formData.doctor_id}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3"
                >
                  <option value="">
                    {formData.department_id && availableDoctors.length === 0
                      ? "No doctors available in this department"
                      : "Select Doctor"}
                  </option>

                  {availableDoctors.map((doctor) => (
                    <option
                      key={doctor.id}
                      value={doctor.id}
                    >
                      {doctor.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Appointment Date
                </label>

                <input
                  type="date"
                  name="appointment_date"
                  value={formData.appointment_date}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Appointment Time
                </label>

                <input
                  type="time"
                  name="appointment_time"
                  value={formData.appointment_time}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3"
                />
              </div>

              <div className="col-span-2">

                <label className="block mb-2 font-medium">
                  Reason for Visit
                </label>

                <textarea
                  rows="5"
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Describe your symptoms or reason for appointment..."
                />

              </div>

              <div className="col-span-2">

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold"
                >
                  Book Appointment
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}
