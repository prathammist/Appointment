import { doctors } from "../data/doctors";
import DoctorCard from "../components/DoctorCard";

export default function Doctors() {
  return (
    <div style={styles.container}>
      <h2>Available Doctors</h2>

      <div style={styles.grid}>
        {doctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px" },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  }
};
