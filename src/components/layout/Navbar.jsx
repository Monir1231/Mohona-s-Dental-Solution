import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { CalendarCheck, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS as links } from "../../constants/site.js";
import { clinic as c } from "../../utils/whatsapp.js";
import { MolarIcon } from "../common/icons.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy text-white text-[13px]">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {c.hoursShort} · {c.closedDay}
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            {c.addressShort}
          </span>
          <a
            href={`tel:${c.phoneTel}`}
            className="ml-auto inline-flex items-center gap-1.5 font-semibold hover:text-lightblue"
          >
            <Phone className="w-4 h-4" />
            Call: {c.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="bg-white/95 backdrop-blur shadow-[0_4px_24px_rgba(15,75,145,0.08)]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0"
            onClick={() => setOpen(false)}
          >
            <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl blue-gradient text-white grid place-items-center shadow-card shrink-0">
              <MolarIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            </span>
            <span className="leading-tight min-w-0">
              <span className="block font-display font-bold text-heading text-base sm:text-lg md:text-xl whitespace-nowrap">
                {c.name}
              </span>
              <span className="block text-[9px] sm:text-[11px] font-bold tracking-[0.12em] sm:tracking-[0.18em] text-primary uppercase whitespace-nowrap">
                {c.tagline}
              </span>
            </span>
          </Link>
          <nav
            className="hidden lg:flex items-center gap-1 mx-auto"
            aria-label="Main"
          >
            {links.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-full text-sm font-semibold transition ${isActive ? "text-primary bg-lightblue" : "text-heading hover:text-primary hover:bg-softbg"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={() => navigate("/appointment")}
            className="hidden sm:inline-flex ml-auto lg:ml-0 items-center gap-2 blue-gradient text-white font-semibold text-sm px-5 py-3 rounded-full shadow-card hover:opacity-95 transition min-h-11"
          >
            <CalendarCheck className="w-4 h-4" /> Book Appointment
          </button>
          <button
            className="lg:hidden ml-auto sm:ml-2 w-11 h-11 grid place-items-center rounded-xl border border-borderblue text-heading"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {open && (
          <nav
            className="lg:hidden border-t border-borderblue bg-white px-4 py-3 flex flex-col"
            aria-label="Mobile"
          >
            {links.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-xl font-semibold min-h-11 ${isActive ? "text-primary bg-lightblue" : "text-heading"}`
                }
              >
                {label}
              </NavLink>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                navigate("/appointment");
              }}
              className="mt-2 blue-gradient text-white font-semibold px-5 py-3 rounded-full min-h-11"
            >
              Book Appointment
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
