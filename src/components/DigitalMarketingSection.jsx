const bears = [
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/d3ad085f0__bear_painting_a_picture_inside_a_house.png",
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/3fb8cf951_bear_sitting_on_a_log_while_playing_on_his_cellphone.png",
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/09d00cc15_tibetanbluebear_a_bear_in_an_armchair_holding_a_duckling_.png",
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/78ca3bc13_tibetanbluebear_a_bear_is_drinking_tea_while_sitting_at_a_patio_.png",
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/6cb716bc8_owen2.png",
];

export default function DigitalMarketingSection() {
  return (
    <section id="digital-marketing" className="py-24 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16 text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-[#c9a84c] mb-4">Passion</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Digital Marketing</h2>
          <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-6" />
        </div>

        {/* Row 1: Collage left, text right */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-8">
          {/* Collage 1 — 2 staggered images */}
          <div className="relative w-full md:w-1/2 flex-shrink-0" style={{ height: "420px" }}>
            <div className="absolute top-0 left-0 w-[62%] h-[68%] overflow-hidden shadow-2xl" onContextMenu={(e) => e.preventDefault()}>
              <img src={bears[0]} alt="Digital marketing creative concept" loading="lazy" className="w-full h-full object-cover select-none" style={{ pointerEvents: 'none' }} />
            </div>
            <div className="absolute bottom-0 right-0 w-[58%] h-[64%] overflow-hidden shadow-2xl border-2 border-[#1a0f2e]" onContextMenu={(e) => e.preventDefault()}>
              <img src={bears[1]} alt="Digital marketing campaign concept" loading="lazy" className="w-full h-full object-cover select-none" style={{ pointerEvents: 'none' }} />
            </div>
          </div>

          {/* Text 1 */}
          <div className="space-y-5 md:w-1/2">
            <p className="text-white/80 leading-relaxed text-base md:text-lg">
              I didn't fall in love with digital marketing because of algorithms or analytics — I fell in love with what it <em>does</em>.
            </p>
            <p className="text-white/70 leading-relaxed text-base">
              A small business that finds its people. A message that lands at exactly the right moment. A brand that finally sounds like itself. These are not small things. These are livelihoods, dreams, and sometimes entire communities sustained by the simple act of being seen.
            </p>
            <p className="text-white/70 leading-relaxed text-base">
              I believe that when businesses thrive, people thrive. Jobs are created. Families are supported. Neighbourhoods grow stronger. Digital marketing — done with intention and care — is one of the most powerful economic tools we have, and I take that seriously.
            </p>
          </div>
        </div>

        {/* Row 2: Text left, collage right */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-12">
          {/* Text 2 */}
          <div className="space-y-5 md:w-1/2">
            <p className="text-white/70 leading-relaxed text-base">
              My goal is not simply to grow a following or boost a metric. It is to help businesses find their voice, connect with the people who need them most, and contribute to an economy built on genuine value and human connection.
            </p>
            <p className="text-[#c9a84c] font-serif text-lg italic leading-relaxed">
              Because at the end of the day, every brand is a community waiting to happen. And I want to help build those communities — one story, one campaign, one connection at a time.
            </p>
          </div>

          {/* Collage 2 — 3 staggered images */}
          <div className="relative w-full md:w-1/2 flex-shrink-0" style={{ height: "420px" }}>
            <div className="absolute top-0 right-0 w-[55%] h-[55%] overflow-hidden shadow-2xl" onContextMenu={(e) => e.preventDefault()}>
              <img src={bears[2]} alt="Brand strategy and community building" loading="lazy" className="w-full h-full object-cover select-none" style={{ pointerEvents: 'none' }} />
            </div>
            <div className="absolute bottom-0 left-0 w-[50%] h-[55%] overflow-hidden shadow-2xl border-2 border-[#1a0f2e]" onContextMenu={(e) => e.preventDefault()}>
              <img src={bears[3]} alt="Customer connection and brand voice" loading="lazy" className="w-full h-full object-cover select-none" style={{ pointerEvents: 'none' }} />
            </div>
            <div className="absolute bottom-8 right-4 w-[38%] h-[40%] overflow-hidden shadow-2xl border-2 border-[#1a0f2e]" onContextMenu={(e) => e.preventDefault()}>
              <img src={bears[4]} alt="Community and meaningful marketing" loading="lazy" className="w-full h-full object-cover select-none" style={{ pointerEvents: 'none' }} />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}