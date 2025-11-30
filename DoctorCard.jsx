import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  return (
    <div style={styles.card}>
      <img src={doctor.image} style={styles.img} />

      <h3>{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <p>Experience: {doctor.experience}</p>

      <Link to={`/book/${doctor.id}`}>
        <button style={styles.btn}>Book Appointment</button>
      </Link>
    </div>
  );
}

const styles = {
  card: {
    width: "280px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    textAlign: "center",
    background: "#fff"
  },
  img: {
    width: "100%",
    height: "180px",
    borderRadius: "8px",
    objectFit: "cover"
  },
  btn: {
    marginTop: "10px",
    padding: "10px 15px",
    background: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};
