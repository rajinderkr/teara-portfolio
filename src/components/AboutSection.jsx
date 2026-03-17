const ABOUT_IMAGE = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/d9327d63a_contactmodel.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative border border-[#c9a84c]/20 border-white/10">
          <img
            src={ABOUT_IMAGE}
            alt="Teara Naprokova - About Section"
            loading="lazy"
            className="w-full h-auto object-cover transition-all duration-700 select-none"
            style={{ maxHeight: "600px", objectPosition: "top", pointerEvents: 'none' }}
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>

        {/* Text */}
        <div className="space-y-6">
          <p className="text-xs tracking-[0.4em] uppercase text-[#c9a84c]">About</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">
            Teara<br />Naprokova
          </h2>
          <div className="w-12 h-px bg-[#c9a84c]" />
          <p className="text-white/75 leading-relaxed text-base">
            I am a digital marketer, graphic designer, and storyteller rooted in Doukhobour tradition — a heritage built on community, compassion, and the radical belief that creativity can change the world.
          </p>
          <p className="text-white/75 leading-relaxed text-base">
            I am a seeker of inventive solutions. A lateral thinker who moves fluidly between brand strategy and poetry, between data analytics and children's literature. My work lives where imagination meets intention — where a colour palette tells a story, a campaign sparks a movement, and a single well-chosen word shifts how someone sees themselves.
          </p>
          <p className="text-white/75 leading-relaxed text-base">
            Inspired by the wisdom of generations past and the urgent questions of today, I bring environmental consciousness, social empathy, and a deep love of learning to everything I create. Nature is my sanctuary. Obscure facts fuel my curiosity. And my Russian black terriers remind me daily that the bond between humans and the living world is worth protecting.
          </p>
          <p className="text-white/60 text-sm italic mt-4">
            I am currently completing an Honours Bachelor of Commerce in Digital Marketing at Fanshawe College, and I hold a Diploma in Graphic Design Technology from CDI College.
          </p>
          <p className="text-[#c9a84c] font-serif text-lg italic mt-4">
            I am a brand in myself — and I can make a brand out of anything.
          </p>
        </div>
      </div>
    </section>
  );
}