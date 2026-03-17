import { useState } from "react";
import { X } from "lucide-react";

const categories = ["Graphics", "Case Studies", "Brand Guides", "Print Design"];

const portfolioItems = [
  // Graphics
  {
    id: 1,
    title: "revivalistfurniturerefinishing",
    category: "Graphics",
    description: "Logo design for Revivalist Furniture Refinishing.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/17f378a7b_revivalistfurniturerefinishing.png",
  },
  {
    id: 2,
    title: "InfintiumLogo",
    category: "Graphics",
    description: "Logo design for Infintium.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/e50ebc171_InfintiumLogo.png",
  },
  {
    id: 3,
    title: "Nourishandsavorlogo",
    category: "Graphics",
    description: "Logo design for Nourish and Savor.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/dfcf51d15_Nourishandsavorlogo.png",
  },
  {
    id: 4,
    title: "Ecoluxglampingresorts",
    category: "Graphics",
    description: "Logo design for EcoLux Glamping Resorts.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/df9d1f50c_Ecoluxglampingresorts.png",
  },
  // Case Studies
  {
    id: 5,
    title: "Pivot Business Revolution",
    category: "Case Studies",
    description: "Brand exploration for Revivalist — colour, texture, and emotion.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/4ba47a941_case-study-cover-1.png",
    link: "https://www.canva.com/design/DAGPFmJ6Yb8/VPjKNVLZ9uJ8r8g9STnfMQ/view?utm_content=DAGPFmJ6Yb8&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h36df289db0",
  },
  {
    id: 6,
    title: "Cfreedom",
    category: "Case Studies",
    description: "Slow food health brand — identity rooted in nature and nourishment.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/954b68a8a_case-study-cover-2.png",
    link: "https://www.canva.com/design/DAGO-PVg_jk/61iVUnnDfUmps9GOT3I0VQ/view?utm_content=DAGO-PVg_jk&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h5e088fea99",
  },
  {
    id: 7,
    title: "Nourish & Savor",
    category: "Case Studies",
    description: "Luxury eco-resort brand study — wilderness meets refinement.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/52683fc1c_case-study-cover-3.png",
    link: "https://www.canva.com/design/DAGPFt47a6Q/tpJveXI2cgMKKmJARFIL3w/view?utm_content=DAGPFt47a6Q&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h7d916e21c5",
  },
  // Brand Guides
  {
    id: 8,
    title: "Revivalist Brand Guide",
    category: "Brand Guides",
    description: "Complete brand identity system for Revivalist Furniture Refinishing.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/fa6a64095_branding-1.png",
  },
  {
    id: 9,
    title: "EcoLux Brand Guide",
    category: "Brand Guides",
    description: "Visual identity guidelines for EcoLux Glamping Resorts.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/52d5dcd4e_branding-2.png",
  },
  {
    id: 10,
    title: "Nourish & Savor Brand Guide",
    category: "Brand Guides",
    description: "Typography, colour, and tone-of-voice guide for a wellness food brand.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/9d89544c5_branding-3.png",
  },
  // Print Design
  {
    id: 11,
    title: "EcoLux Brand Guidelines Book",
    category: "Print Design",
    description: "Printed brand guidelines document — editorial layout and design.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/f1cd27527_print-design-1.png",
    link: "https://online.fliphtml5.com/blzym/uhtb/#p=1",
  },
  {
    id: 12,
    title: "Nourish & Savor Lookbook",
    category: "Print Design",
    description: "Luxury print lookbook showcasing the brand's culinary aesthetic.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/6aa726d3d_print-design-2.png",
    link: "https://online.fliphtml5.com/blzym/ufil/#p=1",
  },
  {
    id: 13,
    title: "Chanterelle Risotto Recipe Book",
    category: "Print Design",
    description: "Editorial recipe booklet — Nourish & Savor branded print design.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/1ea4bba2d_print-design-31.png",
    link: "https://online.fliphtml5.com/blzym/cjdw/",
  },
  {
    id: 14,
    title: "Harmony Digest Magazine",
    category: "Print Design",
    description: "Magazine layout — From Farm to Cosmos, Vol. 1, June 2023.",
    image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/34f9f8273_print-design-4.png",
    link: "https://online.fliphtml5.com/blzym/iqty/#p=1",
  },
];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("Graphics");
  const [hovered, setHovered] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const filtered = portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-[#c9a84c] mb-4">Work</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Portfolio</h2>
          <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-6" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs tracking-[0.25em] uppercase px-5 py-2 border transition-all duration-300 ${
                activeCategory === cat
                  ? "border-[#c9a84c] text-[#c9a84c] bg-[#c9a84c]/10"
                  : "border-white/20 text-white/50 hover:border-white/50 hover:text-white/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={`grid gap-4 ${filtered.length === 4 ? "grid-cols-4" : filtered.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
          {filtered.map(item => (
            <div
              key={item.id}
              className="relative overflow-hidden group cursor-pointer"
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => item.link ? window.open(item.link, "_blank") : setLightbox(item)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* Hover overlay */}
              <div className={`absolute inset-0 bg-[#1a0f2e]/85 flex flex-col justify-end p-6 transition-opacity duration-400 ${hovered === item.id ? "opacity-100" : "opacity-0"}`}>
                <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-2">{item.category}</p>
                <h3 className="font-serif text-xl text-white mb-2">{item.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{item.description}</p>
              </div>
              {/* Always-visible label at bottom */}
              <div className={`absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-[#1a0f2e] to-transparent transition-opacity duration-300 ${hovered === item.id ? "opacity-0" : "opacity-100"}`}>
                <p className="text-white/80 text-sm font-light">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightbox.image}
            alt={lightbox.title}
            className="max-w-full max-h-[85vh] object-contain shadow-2xl"
            onClick={e => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm tracking-widest">{lightbox.title}</p>
        </div>
      )}
    </section>
  );
}