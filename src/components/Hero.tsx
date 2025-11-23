import React from "react";

export default function Hero(): JSX.Element {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero.mp4" type="video/mp4" />
        {/* fallback text */}
      </video>

      {/* Optional overlay so text is readable */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content on top of video */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
          Authentic Flavors,<br />Crafted with Passion
        </h1>

        <p className="mt-4 text-lg md:text-xl text-white/90">
          Experience the warmth of traditional cuisine, reimagined for the modern palate
        </p>

        <a
          href="#about"
          className="inline-block mt-8 bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg font-medium shadow"
        >
          Discover Our Story
        </a>
      </div>
    </section>
  );
}
