const VISION_IMAGE = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/a07d0f12e_PC.jpg";

export default function VisionSection() {
  return (
    <section id="vision" className="relative min-h-screen py-32 overflow-hidden flex items-center">
      {/* Background image with overlay */}
      <div className="absolute inset-0" onContextMenu={(e) => e.preventDefault()}>
        <img
          src={VISION_IMAGE}
          alt="Vision - Design with Purpose"
          loading="lazy"
          className="w-full h-full object-cover select-none"
          style={{ pointerEvents: 'none' }}
        />
        <div className="absolute inset-0 bg-[#1a0f2e]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.4em] uppercase text-[#c9a84c] mb-6">Vision</p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-10 leading-tight">
          Design with Purpose.<br />Stories that Matter.
        </h2>
        <div className="w-12 h-px bg-[#c9a84c] mx-auto mb-10" />
        <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light italic">
          My vision is to use the transformative power of design and digital media to tell stories that matter. Grounded in traditional wisdom and driven by a commitment to social equity and environmental stewardship, I create work that doesn't just look beautiful — it means something.
        </p>
        <p className="text-[#c9a84c] text-lg md:text-xl leading-relaxed font-serif mt-6">
          I believe the best brands are built on truth, sustained by purpose, and powerful enough to bring people home to themselves.
        </p>
      </div>
    </section>
  );
}