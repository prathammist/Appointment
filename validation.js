export function validateAppointment({ name, date, time }) {
  if (!name.trim()) return "Name is required";
  if (!date) return "Please select a date";
  if (!time) return "Please select a time";
  return null;
}
