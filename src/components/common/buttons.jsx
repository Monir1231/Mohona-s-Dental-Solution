import { Link } from 'react-router';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './icons.jsx';
import { clinic, telLink, whatsappLink } from '../../utils/whatsapp.js';

const base = 'inline-flex items-center justify-center gap-2 font-bold rounded-full min-h-11 transition';
export function WhatsAppButton({ children, href, onClick, className = 'px-7 py-3.5', iconClass = 'w-5 h-5' }) {
  const cls = `${base} bg-whatsapp text-white hover:opacity-95 ${className}`;
  if (onClick) return <button type="button" onClick={onClick} className={cls}><WhatsAppIcon className={iconClass} />{children}</button>;
  const external = !href?.startsWith('#');
  return <a href={href || whatsappLink()} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className={cls}><WhatsAppIcon className={iconClass} />{children}</a>;
}
export function CallButton({ children, className = 'px-7 py-3.5', iconClass = 'w-5 h-5' }) {
  return <a href={telLink} className={`${base} bg-white border-2 border-primary text-primary hover:bg-lightblue ${className}`}><Phone className={iconClass} />{children || `Call ${clinic.phoneDisplay}`}</a>;
}
export function GradientButton({ to, children, className = 'px-6 py-3' }) {
  return <Link to={to} className={`${base} blue-gradient text-white hover:opacity-95 ${className}`}>{children}</Link>;
}
export function OutlineButton({ to, href, children, className = 'px-6 py-3' }) {
  const cls = `${base} bg-white border-2 border-primary text-primary hover:bg-lightblue ${className}`;
  return to ? <Link to={to} className={cls}>{children}</Link> : <a href={href} className={cls}>{children}</a>;
}
