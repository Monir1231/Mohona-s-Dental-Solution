const cls = 'absolute top-3 right-3 z-10 rounded-full bg-navy/85 text-white text-[11px] font-bold px-3 py-1.5';
export function DemoBadge() { return <span className={`${cls} tracking-widest`}>DEMO IMAGE</span>; }
export function SourceBadge({ text }) { return <span className={`${cls} tracking-wide`}>{text}</span>; }
