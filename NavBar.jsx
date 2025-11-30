import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav style={styles.nav}>
      <h2 style={{ color: "#fff" }}>Appointment Portal</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Doctors</Link>
        <Link to="/my-appointments" style={styles.link}>My Appointments</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    padding: "15px 25px",
    background: "#2c3e50",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  links: {
    display: "flex",
    gap: "20px"
  },
  link: {
    textDecoration: "none",
    color: "white",
    fontSize: "18px"
  }
};
