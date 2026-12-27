import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Phone } from 'lucide-react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import { WhatsAppIcon } from '../components/common/icons.jsx';
import { clinic as c, telLink, whatsappLink } from '../utils/whatsapp.js';

export default function MainLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);
  const waLink = whatsappLink();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <a href={waLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="hidden lg:grid fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-whatsapp text-white place-items-center shadow-soft hover:scale-105 transition">
        <WhatsAppIcon className="w-7 h-7" />
      </a>
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-borderblue p-3 grid grid-cols-2 gap-3">
        <a href={telLink} className="inline-flex justify-center items-center gap-2 border-2 border-primary text-primary font-bold py-3 rounded-full min-h-11"><Phone className="w-5 h-5" /> Call Now</a>
        <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-whatsapp text-white font-bold py-3 rounded-full min-h-11"><WhatsAppIcon className="w-5 h-5" /> WhatsApp Booking</a>
      </div>
    </div>
  );
}
