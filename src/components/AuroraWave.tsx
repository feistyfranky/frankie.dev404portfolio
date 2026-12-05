"use client";

export default function AuroraWave() {
  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Subtle overhead atmospheric glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(56,189,248,0.13),rgba(129,140,248,0.06)_45%,transparent_75%)]" />

      <svg
        className="aurora-breathe absolute left-1/2 -translate-x-1/2 sm:static sm:translate-x-0 w-[950px] sm:w-full h-full sm:min-w-[1000px] opacity-85 sm:opacity-90"
        viewBox="0 0 1440 650"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Main Gradient fading in/out at screen edges (Sky -> Ice Cyan -> Indigo) */}
          <linearGradient id="aurora-grad-main" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="12%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="42%" stopColor="#7DD3FC" stopOpacity="0.9" />
            <stop offset="68%" stopColor="#22D3EE" stopOpacity="0.82" />
            <stop offset="88%" stopColor="#818CF8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
          </linearGradient>

          {/* Secondary Gradient (Indigo harmonic echo) */}
          <linearGradient id="aurora-grad-echo" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0" />
            <stop offset="20%" stopColor="#818CF8" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.52" />
            <stop offset="82%" stopColor="#818CF8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
          </linearGradient>

          {/* Diffuse Wide Ambient Glow */}
          <filter id="aurora-blur-wide" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="32" result="blur" />
          </filter>

          {/* Focused Core Glow */}
          <filter id="aurora-blur-focused" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
          </filter>
        </defs>

        {/* 1. Deep Ambient Aura Glow */}
        <path
          d="M -40 400 C 220 480, 360 210, 580 200 C 800 190, 940 470, 1160 420 C 1280 390, 1380 280, 1480 250"
          stroke="url(#aurora-grad-main)"
          strokeWidth="64"
          strokeLinecap="round"
          filter="url(#aurora-blur-wide)"
          opacity="0.24"
        />

        {/* 2. Secondary Intertwined Soft Wave */}
        <path
          d="M -40 430 C 200 500, 380 260, 620 250 C 840 240, 960 510, 1180 440 C 1300 400, 1400 320, 1480 290"
          stroke="url(#aurora-grad-echo)"
          strokeWidth="20"
          strokeLinecap="round"
          filter="url(#aurora-blur-focused)"
          opacity="0.35"
        />

        {/* 3. Concentrated Focused Ribbon */}
        <path
          d="M -40 400 C 220 480, 360 210, 580 200 C 800 190, 940 470, 1160 420 C 1280 390, 1380 280, 1480 250"
          stroke="url(#aurora-grad-main)"
          strokeWidth="10"
          strokeLinecap="round"
          filter="url(#aurora-blur-focused)"
          opacity="0.7"
        />

        {/* 4. Crisp High-Definition Core Laser Wave Line */}
        <path
          d="M -40 400 C 220 480, 360 210, 580 200 C 800 190, 940 470, 1160 420 C 1280 390, 1380 280, 1480 250"
          stroke="url(#aurora-grad-main)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* 5. Delicate Harmonic Line */}
        <path
          d="M -40 430 C 200 500, 380 260, 620 250 C 840 240, 960 510, 1180 440 C 1300 400, 1400 320, 1480 290"
          stroke="url(#aurora-grad-echo)"
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}
