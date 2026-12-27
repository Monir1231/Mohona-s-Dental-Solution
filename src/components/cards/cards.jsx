import { Link } from 'react-router';
import { ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { getIcon } from '../../constants/icons.js';
import { img, preselectBooking } from '../../utils/booking.js';
import { clinic } from '../../utils/whatsapp.js';
import { DemoBadge, SourceBadge } from '../common/badges.jsx';
import { CallButton, WhatsAppButton } from '../common/buttons.jsx';

export function TrustCard({ icon: Icon, title, sub }) {
  return (
    <div className="bg-white/80 border border-borderblue rounded-2xl px-3 py-3">
      <Icon className="w-5 h-5 text-primary mx-auto sm:mx-0" />
      <p className="font-display font-bold text-heading text-sm mt-1.5">{title}</p>
      <p className="text-xs">{sub}</p>
    </div>
  );
}

export function ServiceCard({ service, full = false }) {
  const Icon = getIcon(service.icon);
  return (
    <button type="button" data-service-card
      onClick={() => { if (!preselectBooking({ service: service.name })) sessionStorage.setItem('ed-service', service.name); }}
      className="group w-full text-left bg-white border border-borderblue rounded-3xl p-6 shadow-card hover:shadow-soft hover:-translate-y-1 transition h-full">
      <span className="w-14 h-14 rounded-2xl bg-lightblue text-primary grid place-items-center group-hover:blue-gradient group-hover:text-white transition"><Icon className="w-7 h-7" /></span>
      <span className="block font-display font-bold text-heading text-lg mt-4">{service.name}</span>
      <span className="block text-sm mt-1.5 leading-relaxed">{full ? service.detail : service.short}</span>
      <span className="mt-4 inline-flex items-center gap-1.5 text-primary font-bold text-sm">Book this service <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" /></span>
    </button>
  );
}

export function WhyCard({ item }) {
  const Icon = getIcon(item.icon, ShieldCheck);
  return (
    <div className="bg-white rounded-3xl border border-borderblue shadow-card p-6 text-center h-full hover:-translate-y-1 hover:shadow-soft transition">
      <span className="w-14 h-14 mx-auto rounded-2xl bg-lightblue text-primary grid place-items-center"><Icon className="w-7 h-7" /></span>
      <h3 className="font-bold mt-4">{item.title}</h3>
      <p className="text-sm mt-1.5 leading-relaxed">{item.text}</p>
    </div>
  );
}

export function DoctorCard({ doctor }) {
  return (
    <div className="bg-softbg border border-borderblue rounded-[2rem] shadow-card p-6 md:p-10 grid md:grid-cols-[auto_1fr] gap-8 items-center">
      <div className="relative mx-auto w-56 md:w-64 rounded-[2rem] overflow-hidden shadow-soft">
        <img src={img(doctor.image)} alt={doctor.name} width="256" height="320" loading="lazy" decoding="async" className="w-full h-72 md:h-80 object-cover object-[50%_12%]" />
        <SourceBadge text="Clinic photo" />
      </div>
      <div className="text-center md:text-left">
        <h3 className="text-2xl md:text-3xl font-bold">{doctor.name}</h3>
        <p className="mt-2 inline-block bg-lightblue text-primary font-bold text-sm px-4 py-1.5 rounded-full">{doctor.role}</p>
        <p className="mt-3 font-semibold text-heading">{doctor.qualifications}</p>
        <p className="text-sm mt-1">{doctor.specialization}</p>
        <p className="mt-4 leading-relaxed">{doctor.note}</p>
        <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
          <WhatsAppButton className="px-6 py-3" onClick={() => preselectBooking({ doctor: doctor.name })}>Book Now</WhatsAppButton>
          <CallButton className="px-6 py-3" iconClass="w-4 h-4">{clinic.phoneDisplay}</CallButton>
        </div>
      </div>
    </div>
  );
}

export function ReviewCard({ review }) {
  return (
    <>
      <span className="inline-block rounded-full bg-lightblue text-primary text-xs font-bold tracking-widest px-3 py-1 mb-5">GOOGLE REVIEW · {clinic.googleRating} ★ ({clinic.googleReviewCount} REVIEWS)</span>
      <div className="flex justify-center gap-1 text-amber-400" aria-label={`${review.stars} star Google review`}>
        {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={`w-5 h-5 ${s <= review.stars ? 'fill-current' : 'opacity-30'}`} />)}
      </div>
      <blockquote className="mt-5 text-lg md:text-xl leading-relaxed text-heading font-medium">“{review.text}”</blockquote>
      <p className="mt-4 font-display font-bold text-heading">{review.name}</p>
      <p className="text-sm mt-1">{review.date}</p>
    </>
  );
}

export function BlogCard({ post }) {
  return (
    <article className="bg-white rounded-3xl border border-borderblue shadow-card overflow-hidden h-full hover:shadow-soft hover:-translate-y-1 transition">
      <div className="relative">
        <img src={img(post.image)} alt={`${post.title} (demo image)`} width="600" height="400" loading="lazy" decoding="async" className="w-full h-52 object-cover" />
        <DemoBadge />
      </div>
      <div className="p-6">
        <p className="text-xs font-bold tracking-widest text-primary uppercase">{post.date}</p>
        <h3 className="font-bold text-lg mt-2 leading-snug">{post.title}</h3>
        <p className="text-sm mt-2 leading-relaxed">{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-primary font-bold text-sm">Read More <ArrowRight className="w-4 h-4" /></Link>
      </div>
    </article>
  );
}

export function FaqItem({ faq, open, onToggle }) {
  return (
    <div className="bg-softbg border border-borderblue rounded-2xl overflow-hidden">
      <button onClick={onToggle} aria-expanded={open} className="w-full flex items-center justify-between gap-4 text-left px-6 py-4 font-display font-bold text-heading min-h-11">
        {faq.q}
        <span className="text-primary text-2xl leading-none shrink-0">{open ? '−' : '+'}</span>
      </button>
      {open && <p className="px-6 pb-5 leading-relaxed text-[15px]">{faq.a}</p>}
    </div>
  );
}
