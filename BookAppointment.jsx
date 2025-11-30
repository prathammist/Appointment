import { useParams, useNavigate } from "react-router-dom";
import { doctors } from "../data/doctors";
import { saveAppointment } from "../services/storage";
import { validateAppointment } from "../utils/validation";
import { useState } from "react";

export default function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find((d) => d.id == id);

  const [form, setForm] = useState({
    name: "",
    date: "",
    time: ""
  });

  const handleSubmit = () => {
    const error = validateAppointment(form);
    if (error) {
      alert(error);
      return;
    }

    saveAppointment({ ...form, doctor: doctor.name });

    alert("Appointment booked successfully!");
    navigate("/my-appointments");
  };

  return (
    <div style={styles.container}>

      <h2>Book Appointment with {doctor.name}</h2>

      <div style={styles.form}>

        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        />

        <button onClick={handleSubmit}>Confirm Appointment</button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px" },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "300px",
    gap: "10px"
  }
};
