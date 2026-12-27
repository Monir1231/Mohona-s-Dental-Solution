import { lazy, Suspense, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import data from "../data/data.json";
import { clinic as c, telLink } from "../utils/whatsapp.js";
import Reveal from "../components/common/Reveal.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import {
  OutlineButton,
  WhatsAppButton,
} from "../components/common/buttons.jsx";
import { BlogCard, FaqItem, ReviewCard } from "../components/cards/cards.jsx";

// Booking form (react-hook-form) loads only when the appointment section renders.
const AppointmentForm = lazy(
  () => import("../components/forms/AppointmentForm.jsx"),
);

export function TestimonialsSection() {
  const [i, setI] = useState(0);
  const move = (dir) =>
    setI((i + dir + data.testimonials.length) % data.testimonials.length);
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Patients Say"
          text={`Rated ${c.googleRating} from ${c.googleReviewCount} reviews on Google Maps. Selected real Google reviews are shown below.`}
        />
        <Reveal>
          <div className="relative bg-softbg border border-borderblue rounded-[2rem] shadow-card p-8 md:p-12 text-center">
            <ReviewCard review={data.testimonials[i]} />
            <div className="mt-7 flex items-center justify-center gap-4">
              <button
                onClick={() => move(-1)}
                className="w-11 h-11 grid place-items-center rounded-full bg-white border border-borderblue text-primary shadow-card"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="flex gap-2">
                {data.testimonials.map((_, d) => (
                  <button
                    key={d}
                    onClick={() => setI(d)}
                    aria-label={`Testimonial ${d + 1}`}
                    className={`h-2.5 rounded-full transition-all ${d === i ? "w-7 bg-primary" : "w-2.5 bg-borderblue"}`}
                  />
                ))}
              </span>
              <button
                onClick={() => move(1)}
                className="w-11 h-11 grid place-items-center rounded-full bg-white border border-borderblue text-primary shadow-card"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-6 text-sm">
              Selected reviews from Google Maps.{" "}
              <a
                href={c.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-primary font-bold underline"
              >
                Read all reviews on Google Maps
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AppointmentSection() {
  return (
    <section className="py-16 md:py-20 blue-gradient" id="appointment">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-blue-100 font-bold tracking-wide text-sm mb-2">
            — Book Your Appointment
          </p>
          <h2 className="text-3xl md:text-4xl font-bold !text-white">
            Book Your Appointment
          </h2>
          <p className="mt-3 text-blue-50">
            Take the first step towards a healthier smile. Fill in the form and
            send it to the clinic on WhatsApp — {c.hours},{" "}
            {c.closedDay.toLowerCase()}.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="bg-white rounded-3xl shadow-soft p-6 md:p-8 min-h-[520px] grid place-items-center text-primary font-semibold">
              Loading booking form…
            </div>
          }
        >
          <AppointmentForm />
        </Suspense>
      </div>
    </section>
  );
}

export function FaqSection({ full = false }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-16 md:py-20 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          text="Find answers to common questions about our dental care."
        />
        <div className="space-y-3">
          {data.faqs.map((f, i) => (
            <FaqItem
              key={f.q}
              faq={f}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
        {!full && (
          <p className="text-center mt-8">
            <Link
              to="/faq"
              className="text-primary font-bold inline-flex items-center gap-1.5"
            >
              View all questions <ArrowRight className="w-4 h-4" />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

export function BlogSection({ full = false }) {
  return (
    <section className="py-16 md:py-20 bg-softbg" id="blog">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-primary font-bold tracking-wide text-sm mb-2">
              — Our Blog
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Dental Health Tips & Articles
            </h2>
            <p className="mt-2">
              Stay informed with our latest dental health tips, news and advice.{" "}
              <span className="font-semibold">(Demo articles)</span>
            </p>
          </div>
          {!full && (
            <OutlineButton to="/blog">
              View All Blog <ArrowRight className="w-4 h-4" />
            </OutlineButton>
          )}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {data.blog.map((b, i) => (
            <Reveal key={b.slug} delay={i * 0.06}>
              <BlogCard post={b} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


export function MapSection() {
  const clinic = data.clinic;

  const coords = `${clinic.coordinates.lat},${clinic.coordinates.lng}`;

  const embedSrc =
    clinic.mapsEmbedHref ||
    `https://maps.google.com/maps?q=${coords}&z=17&output=embed`;

  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${coords}`;

  return (
    <section className="py-16 md:py-20 bg-white" id="contact-map">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[1fr_1.6fr] gap-10 items-center">

        {/* Clinic Information */}
        <Reveal>
          <p className="text-primary font-bold tracking-wide text-sm mb-2">
            — Our Location
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Visit Our Clinic
          </h2>

          <p className="mt-3 leading-relaxed">
            Find us easily on Google Maps.
          </p>

          <ul className="mt-6 space-y-4">

            {/* Address */}
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />

              <span>
                <strong className="text-heading block">
                  {clinic.fullName}
                </strong>

                {clinic.address}
              </span>
            </li>

            {/* Opening Hours */}
            <li className="flex gap-3">
              <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />

              <span>
                {clinic.hours}
                <br />
                {clinic.closedDay}
              </span>
            </li>

            {/* Phone */}
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />

              <a
                href={telLink}
                className="font-semibold text-heading"
              >
                {clinic.phoneDisplay}
              </a>
            </li>

          </ul>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap gap-3">

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 blue-gradient text-white font-bold px-6 py-3 rounded-full min-h-11"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>

            <WhatsAppButton className="px-6 py-3">
              WhatsApp
            </WhatsAppButton>

            <a
              href={clinic.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border-2 border-primary text-primary font-bold px-6 py-3 rounded-full min-h-11"
            >
              <Star className="w-4 h-4 fill-current" />

              {clinic.googleRating} · {clinic.googleReviewCount} Google Reviews
            </a>

            <a
              href={clinic.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border-2 border-primary text-primary font-bold px-6 py-3 rounded-full min-h-11"
            >
              <MapPin className="w-4 h-4" />
              Open in Google Maps
            </a>

          </div>
        </Reveal>

        {/* Google Map */}
        <Reveal delay={0.08}>
          <div className="relative h-[340px] overflow-hidden rounded-3xl bg-brand-light shadow-card ring-1 ring-brand-light lg:h-[460px]">

            <iframe
              title="Mohona's Dental Solution - Shahjadpur, Dhaka"
              src={embedSrc}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />

          </div>
        </Reveal>

      </div>
    </section>
  );
}

