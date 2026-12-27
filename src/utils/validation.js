export const rules = {
  name: { required: 'Please enter patient name', minLength: { value: 3, message: 'Name is too short' } },
  phone: { required: 'Please enter phone number', pattern: { value: /^(\+?880|0)1[3-9]\d{8}$/, message: 'Enter a valid Bangladeshi mobile number' } },
  service: { required: 'Please select a service' },
  doctor: { required: 'Please select a doctor' },
  date: { required: 'Please select a date' },
  time: { required: 'Please select a time' },
};
export const isClosedDay = (dateStr, closedWeekday = 5) =>
  dateStr ? new Date(`${dateStr}T12:00:00`).getDay() === closedWeekday : false;
