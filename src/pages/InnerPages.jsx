import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import data from '../data/data.json';
import { clinic as c, telLink } from '../utils/whatsapp.js';
import { img } from '../utils/booking.js';
import PageHero from '../components/common/PageHero.jsx';
import { DemoBadge } from '../components/common/badges.jsx';
import { GradientButton } from '../components/common/buttons.jsx';
import { AboutSection, DoctorSection, ImplantSection, ServicesSection, WhyUsSection } from '../sections/AboutServices.jsx';
import { AppointmentSection, BlogSection, FaqSection, MapSection } from '../sections/SocialSections.jsx';

export function About() {
  return (<><PageHero title="About Us" text={`${c.fullName} — dental implants, oral surgery and complete dental care in Malibagh, Dhaka.`} /><AboutSection full /><WhyUsSection /><DoctorSection /><AppointmentSection /></>);
}
export function Services() {
  return (<><PageHero title="Our Services" text="Comprehensive dental services, from implants and oral surgery to everyday family dental care. Tap a service to book it on WhatsApp." /><ServicesSection full /><ImplantSection /><AppointmentSection /></>);
}
export function Doctors() {
  return (<><PageHero title="Our Doctor" text="Meet the doctor at Mohona's Dental Solution Center." /><DoctorSection /><AppointmentSection /></>);
}
export function Appointment() {
  return (<><PageHero title="Book an Appointment" text={`Fill in the form and send it to the clinic on WhatsApp. ${c.hours}, ${c.closedDay.toLowerCase()}.`} /><AppointmentSection /><MapSection /></>);
}
export function Blog() {
  return (<><PageHero title="Dental Health Blog" text="Tips and advice for a healthy smile. Articles on this demo are sample content." /><BlogSection full /></>);
}
export function BlogDetails() {
  const { slug } = useParams();
  const post = data.blog.find((b) => b.slug === slug);
  if (!post) return <NotFound />;
  return (
    <section className="py-14 md:py-20 bg-white">
      <article className="max-w-3xl mx-auto px-4">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-primary font-bold text-sm"><ArrowLeft className="w-4 h-4" /> Back to Blog</Link>
        <p className="text-xs font-bold tracking-widest text-primary uppercase mt-6">{post.date}</p>
        <h1 className="text-3xl md:text-[42px] font-extrabold leading-tight mt-2">{post.title}</h1>
        <div className="relative rounded-[2rem] overflow-hidden shadow-card mt-8">
          <img src={img(post.image)} alt={`${post.title} (demo image)`} width="900" height="600" decoding="async" className="w-full h-[320px] md:h-[420px] object-cover" />
          <DemoBadge />
        </div>
        {post.body.map((p) => <p key={p.slice(0, 24)} className="mt-5 leading-[1.85] text-[16px]">{p}</p>)}
        <div className="mt-10 bg-softbg border border-borderblue rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-display font-bold text-heading">Have a dental problem?<span className="block text-sm font-body font-normal text-body mt-1">Book a visit at {c.fullName}, Malibagh.</span></p>
          <GradientButton to="/appointment">Book Appointment <ArrowRight className="w-4 h-4" /></GradientButton>
        </div>
      </article>
    </section>
  );
}
export function Contact() {
  return (<><PageHero title="Contact Us" text={`${c.address}. Call or WhatsApp ${c.phoneDisplay}, ${c.hours}.`} /><MapSection /><AppointmentSection /></>);
}
export function Faq() {
  return (<><PageHero title="Frequently Asked Questions" text="Common questions about dental care and booking at Mohona's Dental Solution." /><FaqSection full /><AppointmentSection /></>);
}
export function NotFound() {
  return (
    <section className="hero-gradient py-24">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <p className="font-display font-extrabold text-7xl text-primary">404</p>
        <h1 className="text-3xl font-bold mt-3">Page Not Found</h1>
        <p className="mt-3">The page you are looking for does not exist on this demo website.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <GradientButton to="/" className="px-6 py-3">Go to Homepage</GradientButton>
          <a href={telLink} className="inline-flex items-center gap-2 border-2 border-primary text-primary font-bold px-6 py-3 rounded-full min-h-11"><Phone className="w-4 h-4" /> {c.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
