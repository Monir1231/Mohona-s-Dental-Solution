import { Activity, AlignHorizontalJustifyCenter, Baby, CalendarCheck, ClipboardList, Cpu, Heart, MapPin, ShieldCheck, Sparkles, Stethoscope, Sun } from 'lucide-react';
import { MolarIcon } from '../components/common/icons.jsx';
// Maps data.json icon names -> components, so services/whyUs stay data-driven.
export const iconMap = {
  implant: MolarIcon, shield: ShieldCheck, crown: Sparkles, sparkles: Sparkles,
  align: AlignHorizontalJustifyCenter, baby: Baby, activity: Activity, sun: Sun, heart: Heart,
  stethoscope: Stethoscope, cpu: Cpu, clipboard: ClipboardList, calendar: CalendarCheck, map: MapPin,
};
export const getIcon = (name, fallback = MolarIcon) => iconMap[name] || fallback;
