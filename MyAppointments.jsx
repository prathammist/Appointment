import { getAppointments } from "../services/storage";

export default function MyAppointments() {
  const appointments = getAppointments();

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Appointments</h2>

      {appointments.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        appointments.map((a, index) => (
          <div key={index} style={styles.card}>
            <h3>{a.doctor}</h3>
            <p>Patient: {a.name}</p>
            <p>Date: {a.date}</p>
            <p>Time: {a.time}</p>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  card: {
    marginTop: "15px",
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "8px",
    background: "#fff"
  }
};
