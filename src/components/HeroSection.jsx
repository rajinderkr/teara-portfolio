import { useEffect, useRef } from "react";

const HERO_IMAGE = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/918d8b8de_tibetanbluebear_wild_flowers_and_lilacs_blowing_in_the_wind_acc_c886080e-1ed8-4f5e-8917-198efddbac4e.png";

export default function HeroSection() {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative flex items-center justify-center overflow-hidden" style={{ minHeight: "135vh" }}>
      {/* Parallax background */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 w-full h-full scale-110"
        style={{
          backgroundImage: `url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f2e]/60 via-[#1a0f2e]/30 to-[#1a0f2e]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-28 md:pt-32">
        <h1 className="font-serif text-4xl md:text-6xl leading-relaxed text-white mb-10 drop-shadow-lg">
          Come with me on a journey.
        </h1>
        <div className="text-lg md:text-xl text-white/85 leading-relaxed space-y-6 font-light italic">
          <p>
            Not to a place or time — but to a feeling.<br />
            Where imagination knows no bounds,<br />
            the mind is free to roam,<br />
            and dreams take flight on wings of possibility.
          </p>
          <p>
            Here, the sunflower stands tall at dawn —<br />
            symbol of hope, friendship, and renewal.<br />
            Ancient forests whisper. Stories breathe.<br />
            And creativity becomes a tool for change.
          </p>
          <p className="text-[#c9a84c] font-normal not-italic text-xl md:text-2xl tracking-wide">
            Welcome to my world.<br />
            Welcome to my home.
          </p>
        </div>


      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <div className="w-px h-12 bg-white/50 animate-pulse" />
      </div>
    </section>
  );
}