import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";

function App() {
  return (
    <div>
      <NavBar />

      <Routes>
        <Route path="/" element={<Doctors />} />
        <Route path="/book/:id" element={<BookAppointment />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
      </Routes>
    </div>
  );
}

export default App;
