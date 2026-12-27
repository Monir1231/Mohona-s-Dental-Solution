import { CalendarCheck, MapPin, ShieldCheck, Star } from 'lucide-react';
import data from '../data/data.json';
import { clinic as c } from '../utils/whatsapp.js';
import { img } from '../utils/booking.js';
import { MolarIcon } from '../components/common/icons.jsx';
import { CallButton, WhatsAppButton } from '../components/common/buttons.jsx';
import OpeningHoursPill from '../components/common/OpeningHoursPill.jsx';
import { TrustCard } from '../components/cards/cards.jsx';

export default function Hero() {
  return (
    <section className="hero-gradient overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-14 lg:py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 bg-white border border-borderblue text-primary font-semibold text-sm px-4 py-2 rounded-full shadow-card">
            <ShieldCheck className="w-4 h-4" /> {c.heroBadge}
          </span>
          <h1 className="mt-5 text-[38px] leading-[1.08] sm:text-6xl lg:text-[64px] font-extrabold">
            {c.heroTitleA}<br /><span className="text-primary">{c.heroTitleB}</span>
          </h1>
          <p className="mt-5 text-base md:text-lg leading-relaxed max-w-xl">{c.heroText}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <WhatsAppButton href="#appointment" className="px-7 py-3.5 shadow-card">Book an Appointment</WhatsAppButton>
            <CallButton />
          </div>
          <OpeningHoursPill />
          <div className="mt-6 grid grid-cols-3 gap-3 max-w-xl text-center sm:text-left">
            <TrustCard icon={MapPin} title="Malibagh, Dhaka" sub="Azad Tower, D.I.T. Road" />
            <TrustCard icon={CalendarCheck} title="WhatsApp Booking" sub="Book in under a minute" />
            <TrustCard icon={Star} title={`${c.googleRating} on Google`} sub={`${c.googleReviewCount} reviews`} />
          </div>
        </div>
        <div className="relative order-1 lg:order-2">
          <div className="relative overflow-hidden rounded-t-[9rem] rounded-b-[2rem] sm:rounded-t-[12rem] lg:rounded-t-[14rem] shadow-soft bg-[radial-gradient(circle_at_50%_18%,#ffffff_0%,#dbeafe_42%,#b9dcff_78%,#8fc6fb_100%)]">
            <div aria-hidden="true" className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/40" />
            <div aria-hidden="true" className="absolute top-1/3 -left-20 w-48 h-48 rounded-full border-[22px] border-white/30" />
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[130%] h-40 rounded-[100%] bg-primary/15 blur-xl" />
            <img src={img(data.images.hero)} alt="Dentist in Mohona's Dental Solution uniform" width="830" height="1114" fetchPriority="high" decoding="async"
              className="relative w-full h-[440px] min-[400px]:h-[500px] sm:h-[580px] lg:h-[660px] object-contain object-bottom drop-shadow-[0_18px_24px_rgba(11,43,89,0.22)]" />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur rounded-2xl shadow-soft px-4 py-3 sm:px-5 sm:py-4 flex items-center gap-3 sm:gap-4">
              <span className="w-12 h-12 rounded-2xl bg-lightblue text-primary grid place-items-center shrink-0"><MolarIcon className="w-7 h-7" /></span>
              <span>
                <span className="block font-display font-bold text-heading">Your Smile, Our Priority</span>
                <span className="block text-sm">Implants · Oral Surgery · Complete Dental Care</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
