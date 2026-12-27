import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CalendarCheck, X } from 'lucide-react';
import data from '../../data/data.json';
import { TIME_SLOTS } from '../../constants/site.js';
import { isClosedDay, rules } from '../../utils/validation.js';
import { clinic, whatsappLink } from '../../utils/whatsapp.js';
import { WhatsAppIcon } from '../common/icons.jsx';

const inputCls = 'w-full rounded-xl border border-borderblue bg-white px-4 py-3 text-[15px] text-heading min-h-11';
const labelCls = 'block text-sm font-semibold text-heading mb-1.5';
const errCls = 'text-red-600 text-xs mt-1 font-medium';

function Field({ id, label, error, children, span = false }) {
  return (
    <div className={span ? 'sm:col-span-2' : ''}>
      <label className={labelCls} htmlFor={id}>{label}</label>
      {children}
      {error && <p className={errCls}>{error.message}</p>}
    </div>
  );
}

export default function AppointmentForm() {
  const [preview, setPreview] = useState(null);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: { service: '', doctor: data.doctor.name, time: '' },
  });
  const isFriday = isClosedDay(watch('date'));
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    const apply = () => {
      const s = sessionStorage.getItem('ed-service');
      const d = sessionStorage.getItem('ed-doctor');
      if (s) setValue('service', s);
      if (d) setValue('doctor', d);
    };
    apply();
    window.addEventListener('ed-preselect', apply);
    return () => window.removeEventListener('ed-preselect', apply);
  }, [setValue]);

  const onSubmit = (v) => {
    const lines = [
      `Hello ${clinic.fullName}, I would like to book an appointment.`,
      '', `Patient Name: ${v.name}`, `Phone: ${v.phone}`, `Service: ${v.service}`,
      `Preferred Doctor: ${v.doctor}`, `Preferred Date: ${v.date}`, `Preferred Time: ${v.time}`,
    ];
    if (v.message) lines.push(`Message: ${v.message}`);
    setPreview({ text: lines.join('\n') });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="bg-white rounded-3xl shadow-soft p-6 md:p-8 grid sm:grid-cols-2 gap-5 text-left">
        <Field id="f-name" label="Patient Name *" error={errors.name}>
          <input id="f-name" className={inputCls} placeholder="Your full name" {...register('name', rules.name)} />
        </Field>
        <Field id="f-phone" label="Phone Number *" error={errors.phone}>
          <input id="f-phone" className={inputCls} placeholder="01XXXXXXXXX" inputMode="tel" {...register('phone', rules.phone)} />
        </Field>
        <Field id="f-service" label="Select Dental Service *" error={errors.service}>
          <select id="f-service" className={inputCls} {...register('service', rules.service)}>
            <option value="">Select Service</option>
            {data.services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
          </select>
        </Field>
        <Field id="f-doctor" label="Preferred Doctor *" error={errors.doctor}>
          <select id="f-doctor" className={inputCls} {...register('doctor', rules.doctor)}>
            <option value={data.doctor.name}>{data.doctor.name}</option>
          </select>
        </Field>
        <Field id="f-date" label="Preferred Appointment Date *" error={errors.date}>
          <input id="f-date" type="date" min={today} className={inputCls} {...register('date', rules.date)} />
          {isFriday && <p className="text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs mt-2 font-medium">The clinic is closed on Friday. Please choose Saturday to Thursday.</p>}
        </Field>
        <Field id="f-time" label="Preferred Appointment Time *" error={errors.time}>
          <select id="f-time" className={inputCls} {...register('time', rules.time)}>
            <option value="">Select Time</option>
            {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="f-msg" label="Additional Message" span>
          <textarea id="f-msg" rows="3" className={inputCls} placeholder="Describe your dental problem (optional)" {...register('message')} />
        </Field>
        <div className="sm:col-span-2">
          <button type="submit" disabled={isFriday} className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-whatsapp disabled:opacity-50 text-white font-bold px-8 py-3.5 rounded-full min-h-11 hover:opacity-95 transition">
            <WhatsAppIcon /> Book Appointment on WhatsApp
          </button>
          <p className="text-xs mt-3">You will see a preview first. The clinic confirms your appointment time on WhatsApp.</p>
        </div>
      </form>

      {preview && (
        <div className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Appointment preview">
          <div className="bg-white rounded-3xl shadow-soft max-w-md w-full p-6 md:p-8 relative">
            <button onClick={() => setPreview(null)} className="absolute top-4 right-4 w-11 h-11 grid place-items-center rounded-full bg-softbg text-heading" aria-label="Close preview"><X className="w-5 h-5" /></button>
            <h3 className="text-xl font-bold flex items-center gap-2 mb-1"><CalendarCheck className="w-6 h-6 text-primary" /> Appointment Preview</h3>
            <p className="text-sm mb-4">Check your details. This message will open in WhatsApp to <strong className="text-heading">{clinic.phoneDisplay}</strong>.</p>
            <pre className="whitespace-pre-wrap bg-softbg border border-borderblue rounded-2xl p-4 text-sm text-heading font-body">{preview.text}</pre>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setPreview(null)} className="flex-1 border border-borderblue text-heading font-semibold py-3 rounded-full min-h-11">Edit</button>
              <a href={whatsappLink(preview.text)} target="_blank" rel="noreferrer" className="flex-1 inline-flex justify-center items-center gap-2 bg-whatsapp text-white font-bold py-3 rounded-full min-h-11"><WhatsAppIcon className="w-5 h-5" /> Send on WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
