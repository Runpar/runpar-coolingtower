export default function HeromainPage({ locale, herodata }) {
  if (!herodata?.data?.bulletsItems) return null;

  const bullets = herodata.data.bulletsItems;

  return (
    <section className="hero-main relative px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32 font-sarabun flex flex-col items-center text-center overflow-hidden bg-black">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black"></div>
      <div className="absolute top-1/4 left-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-light-gold/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-gold/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-5xl space-y-6 sm:space-y-8">
        {/* Main Title */}
        <div className="space-y-2">
          <h1
            className="
            text-4xl             
            sm:text-4xl 
            md:text-6xl 
            lg:text-7xl 
            font-extrabold leading-tight 
            text-transparent bg-clip-text 
            bg-gradient-to-r from-light-gold via-gold to-dark-gold animate-shimmer
          "
          >
            {locale === "th" ? bullets[0].title.th : bullets[0].title.en}
          </h1>

          <div className="w-20 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4 sm:mt-6 rounded-full"></div>
        </div>

        {/* Subtitle 1 */}
        <h2
          className="
          text-2xl           
          sm:text-2xl 
          md:text-4xl 
          lg:text-5xl 
          font-bold leading-snug 
          text-transparent bg-clip-text 
          bg-gradient-to-r from-light-gold via-gold to-dark-gold 
          drop-shadow-[0_0_30px_rgba(196,140,21,0.5)]
        "
        >
          {locale === "th" ? bullets[1].title.th : bullets[1].title.en}
        </h2>

        {/* Subtitle 2 */}
        <h3
          className="
          text-xl            
          sm:text-xl 
          md:text-2xl 
          lg:text-3xl 
          font-semibold leading-relaxed text-gold/90
        "
        >
          {locale === "th" ? bullets[2].title.th : bullets[2].title.en}
        </h3>

        {/* Description */}
        <p
          className="
          pt-4 
          text-lg           
          sm:text-lg 
          md:text-xl 
          font-medium leading-relaxed 
          text-gray-300 
          max-w-full sm:max-w-2xl md:max-w-3xl mx-auto tracking-wide
        "
        >
          {locale === "th" ? bullets[3].title.th : bullets[3].title.en}
        </p>

        {/* Bottom Accent */}
        <div className="pt-6 sm:pt-8 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-light-gold animate-bounce"></div>
          <div className="w-2 h-2 rounded-full bg-gold animate-bounce delay-100"></div>
          <div className="w-2 h-2 rounded-full bg-dark-gold animate-bounce delay-200"></div>
        </div>
      </div>
    </section>
  );
}
