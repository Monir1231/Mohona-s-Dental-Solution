export function preselectBooking({ service, doctor } = {}) {
  if (service) sessionStorage.setItem('ed-service', service);
  if (doctor) sessionStorage.setItem('ed-doctor', doctor);
  window.dispatchEvent(new CustomEvent('ed-preselect'));
  const el = document.getElementById('appointment');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return Boolean(el);
}
export const img = (p) => `${import.meta.env.BASE_URL}${p}`;
