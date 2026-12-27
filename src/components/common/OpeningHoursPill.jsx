import { Clock } from 'lucide-react';
import { clinic } from '../../utils/whatsapp.js';
import { useOpeningStatus } from '../../hooks/useOpeningStatus.js';
export default function OpeningHoursPill() {
  const cfg = clinic.openingHours;
  const status = useOpeningStatus(cfg);
  return (
    <div data-testid="opening-hours" className="mt-5 flex items-center gap-3 bg-white/90 border border-borderblue rounded-2xl shadow-card px-4 py-3 max-w-xl">
      <span className="w-11 h-11 rounded-2xl bg-lightblue text-primary grid place-items-center shrink-0"><Clock className="w-6 h-6" /></span>
      <span>
        <span className="flex items-center gap-2 font-display font-bold text-heading">
          <span aria-hidden="true" className={`w-2.5 h-2.5 rounded-full shrink-0 animate-pulse ${status.isOpen ? 'bg-green-500' : 'bg-red-500'}`} />
          {status.text}
        </span>
        <span className="block text-sm mt-0.5">{cfg.daysLabel}</span>
      </span>
    </div>
  );
}
