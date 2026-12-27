import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import data from '../data/data.json';
import { clinic as c } from '../utils/whatsapp.js';
import { img, preselectBooking } from '../utils/booking.js';
import { MolarIcon } from '../components/common/icons.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { SourceBadge } from '../components/common/badges.jsx';
import { GradientButton, OutlineButton, WhatsAppButton } from '../components/common/buttons.jsx';
import { DoctorCard, ServiceCard, WhyCard } from '../components/cards/cards.jsx';

export function AboutSection({ full = false }) {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal className="relative">
          <div className="relative rounded-[2rem] overflow-hidden shadow-soft">
            <img src={img(data.images.clinic)} alt="Mohona's Dental Solution Center clinic interior, Malibagh" width="900" height="1200" loading="lazy" decoding="async" className="w-full h-[340px] md:h-[460px] object-cover" />
            <SourceBadge text={data.imageCaptions.clinic} />
            <div className="absolute bottom-4 left-4 bg-white rounded-2xl shadow-card px-5 py-3 flex items-center gap-3">
              <MolarIcon className="w-8 h-8 text-primary" />
              <span className="font-display font-bold text-heading leading-tight">Your Smile<br />Our Priority</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-primary font-bold tracking-wide text-sm mb-2">— About Our Clinic</p>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">{c.fullName}</h2>
          <p className="mt-4 leading-relaxed">{c.aboutText}</p>
          {full && <p className="mt-3 leading-relaxed">From a single missing tooth to complete smile rehabilitation, treatment is planned clearly before it begins, so you know your options, steps and aftercare. Book a visit on WhatsApp and the clinic will confirm your time.</p>}
          <ul className="mt-6 grid sm:grid-cols-2 gap-3">
            {c.aboutPoints.map((p) => (
              <li key={p} className="flex items-center gap-2.5 font-medium text-heading"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" />{p}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <GradientButton to="/about">Learn More <ArrowRight className="w-4 h-4" /></GradientButton>
            <OutlineButton href="#appointment">Book a Visit</OutlineButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesSection({ full = false }) {
  const [expanded, setExpanded] = useState(full);
  const [limit, setLimit] = useState(8);
  useEffect(() => {
    const f = () => setLimit(window.innerWidth < 768 ? 4 : 8);
    f(); window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  const shown = expanded ? data.services : data.services.slice(0, limit);
  return (
    <section className="py-16 md:py-20 bg-softbg" id="services">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading eyebrow="Our Services" title="Comprehensive Dental Services" text="From dental implants and oral surgery to complete family dental care, we've got you covered." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" data-testid="service-grid">
          {shown.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 0.05}><ServiceCard service={s} full={full} /></Reveal>
          ))}
        </div>
        {!full && (
          <div className="text-center mt-9">
            <button onClick={() => setExpanded(!expanded)} className="inline-flex items-center gap-2 bg-white border-2 border-primary text-primary font-bold px-7 py-3 rounded-full min-h-11 hover:bg-lightblue">
              {expanded ? 'View Less' : `View More Services (${data.services.length - limit} more)`}
              <ChevronDown className={`w-4 h-4 transition ${expanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function ImplantSection() {
  return (
    <section className="py-16 md:py-20 bg-navy text-blue-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <p className="text-blue-300 font-bold tracking-wide text-sm mb-2">— Our Special Focus</p>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight !text-white">Dental Implants & Oral Surgery in Malibagh</h2>
          <p className="mt-4 leading-relaxed text-blue-100/90">Missing teeth, difficult extractions or jaw problems need careful planning. At Mohona's Dental Solution, implant and surgical treatment is explained step by step — assessment, treatment plan, procedure and aftercare — before you decide.</p>
          <ul className="mt-6 space-y-3">
            {['Fixed replacement for missing teeth', 'Planned surgical care with clear aftercare', 'Complete smile rehabilitation options'].map((t) => (
              <li key={t} className="flex gap-2.5 font-medium text-white"><CheckCircle2 className="w-5 h-5 text-blue-300 shrink-0" />{t}</li>
            ))}
          </ul>
          <WhatsAppButton className="mt-8 px-7 py-3.5" onClick={() => preselectBooking({ service: 'Dental Implants' })}>Book an Implant Consultation</WhatsAppButton>
        </Reveal>
        <Reveal delay={0.08} className="relative">
          <div className="relative rounded-[2rem] overflow-hidden shadow-soft">
            <img src={img(data.images.implant)} alt="Dental treatment at Mohona's Dental Solution Center, Malibagh" width="1200" height="1006" loading="lazy" decoding="async" className="w-full h-[340px] md:h-[460px] object-cover" />
            <SourceBadge text={data.imageCaptions.implant} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function DoctorSection() {
  return (
    <section className="py-16 md:py-20 bg-white" id="doctor">
      <div className="max-w-5xl mx-auto px-4">
        <SectionHeading eyebrow="Meet Our Doctor" title="Our Expert Dentist" text="Skilled, caring and dedicated to your dental health." />
        <Reveal><DoctorCard doctor={data.doctor} /></Reveal>
      </div>
    </section>
  );
}

export function WhyUsSection() {
  return (
    <section className="py-16 md:py-20 bg-sectionbg">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading eyebrow="Why Choose Us" title="Why Choose Mohona's Dental Solution?" text="We go beyond treatment — we care about your overall oral health and comfort." />
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {data.whyUs.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.05} className={i === 4 ? 'col-span-2 lg:col-span-1' : ''}><WhyCard item={w} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
