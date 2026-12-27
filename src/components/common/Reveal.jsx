import { useReveal } from '../../hooks/useReveal.js';
export default function Reveal({ children, className = '', delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(22px)',
      transition: `opacity .45s ease ${delay}s, transform .45s ease ${delay}s`,
    }}>{children}</div>
  );
}
