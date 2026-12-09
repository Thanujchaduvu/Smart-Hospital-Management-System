import { useEffect, useState } from "react";

const scheduledStatuses = new Set(["pending", "confirmed", "scheduled"]);
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });
const timeFormat = new Intl.DateTimeFormat(undefined, { timeStyle: "short" });

function startTime({ appointment_date, appointment_time }) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(appointment_date)) {
    return new Date(`${appointment_date}T${appointment_time}`);
  }
  const date = new Date(appointment_date);
  if (typeof appointment_time !== "string") return new Date(NaN);
  const [hours, minutes, seconds = 0] = appointment_time.split(":").map(Number);
  date.setHours(hours, minutes, seconds, 0);
  return date;
}

export default function UpcomingAppointment({ appointments, loading, unavailable }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  const next = appointments
    .filter(({ status }) => scheduledStatuses.has(status?.trim().toLowerCase()))
    .map((appointment) => ({
      appointment,
      start: startTime(appointment),
    }))
    .filter(({ start }) => start.getTime() >= now)
    .sort((first, second) => first.start - second.start)[0];

  return (
    <section className="mt-10 rounded-xl bg-white shadow">
      <h2 className="border-b p-5 text-xl font-bold">Upcoming Appointment</h2>
      <div className="p-5">
        {loading ? (
          <p role="status">Loading appointments…</p>
        ) : unavailable ? (
          <p>Appointments are unavailable.</p>
        ) : next ? (
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-bold">{next.appointment.doctor_name}</h3>
              <p className="hospital-subtitle">{next.appointment.department}</p>
              <p className="mt-2">{next.appointment.reason}</p>
            </div>
            <div>
              <p><strong>Date:</strong> {dateFormat.format(next.start)}</p>
              <p><strong>Time:</strong> {timeFormat.format(next.start)}</p>
              <p className="mt-3">{next.appointment.status}</p>
            </div>
          </div>
        ) : (
          <p className="hospital-subtitle py-5 text-center">No upcoming appointments.</p>
        )}
      </div>
    </section>
  );
}
