import data from '../data/data.json';
export const clinic = data.clinic;
export const whatsappLink = (text = `Hello ${clinic.name}, I would like to book an appointment.`) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = `tel:${clinic.phoneTel}`;
