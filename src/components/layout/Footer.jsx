import { Link } from 'react-router';
import { Clock, MapPin, Phone } from 'lucide-react';
import data from '../../data/data.json';
import { MolarIcon } from '../common/icons.jsx';
import { WhatsAppButton } from '../common/buttons.jsx';

export default function Footer() {
  const c = data.clinic;
  return (
    <footer className="bg-footerbg text-blue-100 mt-0 pb-24 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-12 h-12 rounded-2xl bg-white text-primary grid place-items-center"><MolarIcon className="w-7 h-7" /></span>
            <span className="leading-tight">
              <span className="block font-display font-bold text-white text-lg">{c.name}</span>
              <span className="block text-[11px] font-bold tracking-[0.18em] uppercase text-blue-200">{c.tagline}</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed">Healthy smile, confident you. Dental implants, oral surgery and complete dental care in Malibagh, Dhaka.</p>
          <p className="mt-4 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-widest">{c.demoLabel.toUpperCase()}</p>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {[['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Our Doctor', '/doctors'], ['Blog', '/blog'], ['FAQ', '/faq'], ['Contact', '/contact'], ['Book Appointment', '/appointment']].map(([l, to]) => (
              <li key={to}><Link className="hover:text-white" to={to}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Our Services</h3>
          <ul className="space-y-2.5 text-sm">
            {data.services.slice(0, 6).map((s) => <li key={s.id}><Link className="hover:text-white" to="/services">{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li><a href={`tel:${c.phoneTel}`} className="inline-flex gap-2 hover:text-white"><Phone className="w-4 h-4 mt-0.5 shrink-0" />{c.phoneDisplay}</a></li>
            <li className="inline-flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" />{c.address}</li>
            <li className="inline-flex gap-2"><Clock className="w-4 h-4 mt-0.5 shrink-0" />{c.hours}<br />{c.closedDay}</li>
          </ul>
          <WhatsAppButton className="mt-5 px-5 py-3 font-semibold">WhatsApp Us</WhatsAppButton>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 py-5 text-xs flex flex-wrap gap-3 justify-between">
          <span>© {new Date().getFullYear()} {c.fullName}. Demo concept website.</span>
          <span>Images marked Demo Image are placeholders, not clinic photographs.</span>
        </div>
      </div>
    </footer>
  );
}
