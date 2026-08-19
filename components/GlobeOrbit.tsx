// Signature ambient motif — abstracted from the SOL globe mark: three
// off-axis orbital rings in the brand gradient, slowly rotating, plus
// a handful of drifting "leaf" particles for a greener, livelier feel.
export default function GlobeOrbit({ variant = "hero" }: { variant?: "hero" | "page" }) {
  const size = variant === "hero" ? 640 : 460;
  const leafCount = variant === "hero" ? 10 : 6;

  return (
    <div className="orbit-motif" aria-hidden="true">
      <svg
        className="orbit-ring"
        width={size}
        height={size}
        viewBox="0 0 640 640"
        style={{ position: "absolute", right: variant === "hero" ? -160 : -140, top: -140 }}
      >
        <defs>
          <linearGradient id="og1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B3B5C" />
            <stop offset="55%" stopColor="#0EA5A0" />
            <stop offset="100%" stopColor="#3FAE49" />
          </linearGradient>
        </defs>
        <ellipse cx="320" cy="320" rx="280" ry="120" stroke="url(#og1)" strokeWidth="1.4" fill="none" opacity="0.22" />
        <ellipse cx="320" cy="320" rx="280" ry="120" stroke="url(#og1)" strokeWidth="1" fill="none" opacity="0.16" transform="rotate(58 320 320)" />
        <ellipse cx="320" cy="320" rx="280" ry="120" stroke="url(#og1)" strokeWidth="1" fill="none" opacity="0.14" transform="rotate(-58 320 320)" />
        <circle cx="320" cy="320" r="3.5" fill="#0EA5A0" opacity="0.6" />
      </svg>
      <svg
        className="orbit-ring reverse"
        width={size * 0.6}
        height={size * 0.6}
        viewBox="0 0 640 640"
        style={{ position: "absolute", left: variant === "hero" ? -120 : -140, bottom: -160 }}
      >
        <ellipse cx="320" cy="320" rx="240" ry="100" stroke="#3FAE49" strokeWidth="1" fill="none" opacity="0.12" transform="rotate(20 320 320)" />
        <ellipse cx="320" cy="320" rx="240" ry="100" stroke="#0B3B5C" strokeWidth="1" fill="none" opacity="0.12" transform="rotate(-40 320 320)" />
      </svg>

      {/* Soft moving green/teal glow blobs for extra depth */}
      <div className="ambient-blob blob-a" />
      <div className="ambient-blob blob-b" />

      {/* Drifting leaf particles */}
      <svg className="leaf-field" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: leafCount }).map((_, i) => {
          const x = (i * 113 + 60) % 1200;
          const startY = 800 + (i % 5) * 70;
          const scale = 0.8 + (i % 4) * 0.22;
          const dur = 20 + (i % 6) * 4;
          const delay = (i * 1.6) % 18;
          const color = i % 2 === 0 ? "#3FAE49" : "#0EA5A0";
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
                opacity="0.4"
                transform={`scale(${scale})`}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
