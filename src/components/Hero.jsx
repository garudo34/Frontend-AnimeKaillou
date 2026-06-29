function Hero({ anime }) {
  return (
    <section className="relative h-[70vh] overflow-hidden">
      <img
        src={`http://localhost:3000${anime.banniere}`}
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-end px-6 pb-20">
        <div className="max-w-2xl">
          <h1 className="text-6xl font-black mb-4">{anime.title}</h1>

          <p className="text-zinc-300 leading-relaxed line-clamp-5">
            {anime.synopsis}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
