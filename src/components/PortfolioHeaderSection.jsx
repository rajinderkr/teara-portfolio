export default function PortfolioHeaderSection() {
  return (
    <section className="relative min-h-[100vh] px-6 flex items-center justify-center overflow-hidden" onContextMenu={(e) => e.preventDefault()}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2d1b4e]/40 to-[#1a0f2e]" />

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
         <div className="relative pt-20 md:pt-20 pt-0 flex flex-col items-center -translate-y-[20%] md:translate-y-0">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/70c1d3a73_492b7d4f-d6d0-4d42-a197-a6837abc0412.png"
              alt="Teara Naprokova - Designer and Digital Marketer"
              loading="lazy"
              className="w-full max-w-2xl h-auto select-none"
              style={{ pointerEvents: 'none' }}
            />
           <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-0 text-center px-8 py-6 translate-y-20 md:translate-y-0">
              <p className="text-[#c9a84c] text-sm md:text-lg tracking-[0.3em] uppercase font-light whitespace-nowrap">
                Design ~ Strategy ~ Story
              </p>
            <div className="flex justify-center mt-3">
              <div className="w-16 h-px bg-[#c9a84c]" />
            </div>
          </div>
        </div>
        
        <p className="text-white/75 text-lg leading-relaxed max-w-2xl mx-auto mt-12 md:mt-0">
          This is a showcase of my work in digital marketing, graphic design, and brand development — where creative thinking meets measurable results. Browse my projects, explore my process, and see how I turn ideas into impact.
        </p>
      </div>
    </section>
  );
}