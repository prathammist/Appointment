export function getAppointments() {
  return JSON.parse(localStorage.getItem("appointments") || "[]");
}

export function saveAppointment(appt) {
  const existing = getAppointments();
  existing.push(appt);
  localStorage.setItem("appointments", JSON.stringify(existing));
}
