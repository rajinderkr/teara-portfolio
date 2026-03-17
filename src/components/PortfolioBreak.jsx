export default function PortfolioBreak() {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: "180px" }}>
      <svg
        viewBox="0 0 1440 180"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        {/* Background fill */}
        <rect width="1440" height="180" fill="#1a0f2e" />

        {/* Decorative ink-wash / storybook brushstroke divider */}
        <path
          d="M0,90 C120,30 240,150 360,90 C480,30 600,150 720,90 C840,30 960,150 1080,90 C1200,30 1320,150 1440,90 L1440,180 L0,180 Z"
          fill="#2d1b4e"
          opacity="0.7"
        />
        <path
          d="M0,110 C180,50 360,160 540,100 C720,40 900,160 1080,100 C1260,40 1380,140 1440,100 L1440,180 L0,180 Z"
          fill="#1a0f2e"
          opacity="0.9"
        />

        {/* Golden horizontal rule */}
        <line x1="120" y1="90" x2="1320" y2="90" stroke="#c9a84c" strokeWidth="0.5" opacity="0.3" />

        {/* Small decorative diamond */}
        <polygon points="720,80 728,90 720,100 712,90" fill="none" stroke="#c9a84c" strokeWidth="1" opacity="0.5" />

        {/* Side ornament lines */}
        <line x1="120" y1="90" x2="660" y2="90" stroke="#c9a84c" strokeWidth="0.5" opacity="0.4" />
        <line x1="780" y1="90" x2="1320" y2="90" stroke="#c9a84c" strokeWidth="0.5" opacity="0.4" />

        {/* Tiny storybook-style corner flourishes */}
        <path d="M130,85 Q140,75 150,85" fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.35" />
        <path d="M1290,85 Q1300,75 1310,85" fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.35" />

        {/* Scattered ink dots */}
        {[200, 350, 500, 650, 790, 940, 1090, 1240].map((x, i) => (
          <circle key={i} cx={x} cy={90} r="1.5" fill="#c9a84c" opacity="0.25" />
        ))}
      </svg>

      {/* Text label */}
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-xs tracking-[0.5em] uppercase text-[#c9a84c]/50 font-light" style={{ fontFamily: "'Jost', sans-serif" }}>
          Selected Works
        </p>
      </div>
    </div>
  );
}