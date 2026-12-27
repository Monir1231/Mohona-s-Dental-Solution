export default function PageHero({ title, text }) {
  return (
    <section className="hero-gradient py-14 md:py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">{title}</h1>
        <p className="mt-4 text-base md:text-lg leading-relaxed">{text}</p>
      </div>
    </section>
  );
}
