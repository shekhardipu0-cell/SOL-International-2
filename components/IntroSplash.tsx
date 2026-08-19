"use client";

import { useLayoutEffect, useMemo, useState } from "react";

// Full-viewport, one-time cinematic opening: logo fades in from white with a
// soft glow, gentle energy-wave rings and floating particles, then
// "SAVE OUR LIFE" / "SOL INTERNATIONAL" / brand line reveal in sequence.
// The whole splash then cross-fades (with a slight logo shrink) into the
// real homepage, where the same logo already sits in the header — giving
// the impression of one continuous motion. Runs once per browser session.
export default function IntroSplash() {
  const [phase, setPhase] = useState<"in" | "hold" | "out" | "done">("in");

  const particles = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => {
        const angle = (i / 14) * Math.PI * 2;
        const radius = 130 + (i % 4) * 34;
        return {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          dur: 5 + (i % 5) * 1.4,
          delay: (i * 0.35) % 4,
          size: 3 + (i % 3),
        };
      }),
    []
  );

  useLayoutEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("sol-intro-seen") === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      setPhase("done");
      return;
    }

    const t1 = setTimeout(() => setPhase("hold"), 550);
    const t2 = setTimeout(() => setPhase("out"), 4400);
    const t3 = setTimeout(() => {
      setPhase("done");
      try {
        sessionStorage.setItem("sol-intro-seen", "1");
      } catch {
        /* ignore */
      }
    }, 5100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (phase === "done") return null;

  const revealed = phase !== "in";

  return (
    <div className={`intro-splash ${phase === "out" ? "intro-out" : ""}`} aria-hidden="true">
      <svg className="intro-curves" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="introCurveGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B3B5C" />
            <stop offset="55%" stopColor="#0EA5A0" />
            <stop offset="100%" stopColor="#3FAE49" />
          </linearGradient>
        </defs>
        <ellipse cx="500" cy="500" rx="430" ry="200" stroke="url(#introCurveGrad)" strokeWidth="1.1" fill="none" opacity="0.16" />
        <ellipse cx="500" cy="500" rx="430" ry="200" stroke="url(#introCurveGrad)" strokeWidth="1" fill="none" opacity="0.11" transform="rotate(58 500 500)" />
        <ellipse cx="500" cy="500" rx="430" ry="200" stroke="url(#introCurveGrad)" strokeWidth="1" fill="none" opacity="0.10" transform="rotate(-58 500 500)" />
      </svg>

      <div className="intro-stage">
        <span className="intro-wave w1" />
        <span className="intro-wave w2" />
        <span className="intro-wave w3" />

        <div className="intro-particles">
          {particles.map((p, i) => (
            <span
              key={i}
              className="intro-particle"
              style={
                {
                  "--px": `${p.x}px`,
                  "--py": `${p.y}px`,
                  "--dur": `${p.dur}s`,
                  "--delay": `${p.delay}s`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="intro-logo-wrap">
          <div className="intro-glow" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="SOL International" className="intro-logo" />
        </div>
      </div>

      <div className="intro-copy">
        <div className={`intro-title ${revealed ? "intro-in" : ""}`}>SAVE OUR LIFE</div>
        <div className={`intro-subtitle ${revealed ? "intro-in" : ""}`}>SOL INTERNATIONAL</div>
        <div className={`intro-tagline ${revealed ? "intro-in" : ""}`}>
          Advancing Healthcare. Delivering Quality. Inspiring Life.
        </div>
      </div>
    </div>
  );
}
