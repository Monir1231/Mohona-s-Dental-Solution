import Reveal from './Reveal.jsx';
export default function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <Reveal className={`${center ? 'text-center mx-auto' : ''} max-w-2xl mb-10`}>
      <p className="text-primary font-bold tracking-wide text-sm mb-2">— {eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-bold leading-tight">{title}</h2>
      {text && <p className="mt-3 text-[15px] leading-relaxed">{text}</p>}
    </Reveal>
  );
}
