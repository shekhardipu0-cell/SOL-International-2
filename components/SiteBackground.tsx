"use client";

// Global ambient background — orbit rings + drifting leaf particles.
// Rendered once in the root layout as a fixed full-viewport layer so the
// same "alive" motif is visible behind every page, not just the hero.
export default function SiteBackground() {
  const leafCount = 16;
  const particleCount = 12;

  return (
    <div className="site-bg" aria-hidden="true">
      <svg
        className="orbit-ring"
        width={900}
        height={900}
        viewBox="0 0 640 640"
        style={{ position: "absolute", right: -220, top: -220 }}
      >
        <defs>
          <linearGradient id="sbg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B3B5C" />
            <stop offset="55%" stopColor="#0EA5A0" />
            <stop offset="100%" stopColor="#3FAE49" />
          </linearGradient>
        </defs>
        <ellipse cx="320" cy="320" rx="280" ry="120" stroke="url(#sbg1)" strokeWidth="1.4" fill="none" opacity="0.10" />
        <ellipse cx="320" cy="320" rx="280" ry="120" stroke="url(#sbg1)" strokeWidth="1" fill="none" opacity="0.08" transform="rotate(58 320 320)" />
        <ellipse cx="320" cy="320" rx="280" ry="120" stroke="url(#sbg1)" strokeWidth="1" fill="none" opacity="0.07" transform="rotate(-58 320 320)" />
        <circle cx="320" cy="320" r="4.5" fill="#0B8F89" opacity="0.5" />
      </svg>

      <svg
        className="orbit-ring reverse"
        width={560}
        height={560}
        viewBox="0 0 640 640"
        style={{ position: "absolute", left: -180, bottom: -200 }}
      >
        <ellipse cx="320" cy="320" rx="240" ry="100" stroke="#3FAE49" strokeWidth="1" fill="none" opacity="0.07" transform="rotate(20 320 320)" />
        <ellipse cx="320" cy="320" rx="240" ry="100" stroke="#0B3B5C" strokeWidth="1" fill="none" opacity="0.07" transform="rotate(-40 320 320)" />
      </svg>

      <div className="ambient-blob blob-a" />
      <div className="ambient-blob blob-b" />

      <div className="particle-field">
        {Array.from({ length: particleCount }).map((_, i) => {
          const left = (i * 8.3 + 4) % 100;
          const top = (i * 13.7 + 6) % 100;
          const dur = 14 + (i % 6) * 4;
          const delay = (i * 0.9) % 10;
          const size = 3 + (i % 3);
          return (
            <span
              key={i}
              className="bg-particle"
              style={
                {
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  "--dur": `${dur}s`,
                  "--delay": `${delay}s`,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>

      <svg className="leaf-field" viewBox="0 0 1200 2400" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: leafCount }).map((_, i) => {
          const x = (i * 97 + 40) % 1200;
          const startY = 2400 + (i % 6) * 90;
          const scale = 0.9 + (i % 4) * 0.25;
          const dur = 22 + (i % 7) * 4;
          const delay = (i * 1.3) % 20;
          const color = i % 2 === 0 ? "#2F9C3D" : "#0B8F89";
          return (
            <g
              key={i}
              className="leaf"
              style={
                {
                  "--x": `${x}px`,
                  "--start-y": `${startY}px`,
                  "--dur": `${dur}s`,
                  "--delay": `${delay}s`,
                } as React.CSSProperties
              }
            >
              <path
                d="M0 8 C 3 -4, 11 -4, 14 8 C 11 14, 3 14, 0 8 Z"
                fill={color}
                opacity="0.35"
                transform={`scale(${scale})`}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
