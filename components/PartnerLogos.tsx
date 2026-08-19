const CURRENT_PARTNERS = [
  { src: "/logos/current/xieli.png", alt: "Xieli Pharmaceutical" },
  { src: "/logos/current/gattefosse.png", alt: "Gattefossé" },
  { src: "/logos/current/deli-biochemical.png", alt: "Deli Biochemical Industry" },
  { src: "/logos/current/jubilant-pharmova.png", alt: "Jubilant Pharmova" },
  { src: "/logos/current/roquette.png", alt: "Roquette" },
  { src: "/logos/current/orchid-pharma.png", alt: "Orchid Pharma" },
  { src: "/logos/current/armor-pharma.png", alt: "Armor Pharma" },
  { src: "/logos/current/nouryon.png", alt: "Nouryon" },
  { src: "/logos/current/anhui-sunhere.png", alt: "Anhui Sunhere" },
  { src: "/logos/current/tj-pharma.png", alt: "TJ Pharma" },
  { src: "/logos/current/solvay.png", alt: "Solvay" },
  { src: "/logos/current/matrix-life-science.png", alt: "Matrix Life Science" },
  { src: "/logos/current/onika.png", alt: "Onika" },
  { src: "/logos/current/kadamb-pharmachem.png", alt: "Kadamb Pharmachem" },
  { src: "/logos/current/waylink-life-science.png", alt: "Waylink Life Science" },
  { src: "/logos/current/indenta.png", alt: "Indenta" },
  { src: "/logos/current/jingfeng-pharmaceutical.png", alt: "Jingfeng Pharmaceutical" },
  { src: "/logos/current/meghmani.png", alt: "Meghmani" },
];

// Same-company asset — pulled directly from solint-bd.com until moved to /public/logos/former locally.
const FORMER_PARTNERS = [
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/1-768x151.png", alt: "Deli Biochemical Industry" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/15_3.png", alt: "IFF Pharma Solutions" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/2.-Roquette.svg", alt: "Roquette" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/5.-Innophos.svg", alt: "Innophos" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/6.-Pharm-a-spheres.svg", alt: "Pharm-a-spheres" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/9.2-Asahi-Kasei_blue.svg", alt: "Asahi Kasei" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/12.-Syensqo.svg", alt: "Syensqo" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/DuPont20logo.webp", alt: "DuPont" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/icl.svg", alt: "ICL" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/signet.png", alt: "Signet" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/Tate_Lyle.png", alt: "Tate & Lyle" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/A20close-up20of20a20sign__Description20automatically20generated-768x219.jpeg", alt: "Imerys" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/17.1-Specialty-Minerals.svg", alt: "Specialty Minerals" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/18.-JVP.svg", alt: "JVP" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/27.-Galactic.svg", alt: "Galactic" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/28.-Pfanstiehl.svg", alt: "Pfanstiehl" },
  { src: "https://solint-bd.com/wp-content/uploads/2026/06/novo.png", alt: "Novo Nordisk Pharmatech" },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/morimura-768x107.webp", alt: "Morimura Bros., Inc." },
  { src: "https://solint-bd.com/wp-content/uploads/2025/11/SSB.webp", alt: "SSB (Stroever Schellack Bremen)" },
];

export default function PartnerLogos() {
  const currentTrack = [...CURRENT_PARTNERS, ...CURRENT_PARTNERS];
  const formerTrack = [...FORMER_PARTNERS, ...FORMER_PARTNERS];

  return (
    <>
      {/* ---- Current Partners: large, live-scrolling marquee ---- */}
      <div className="marquee current-marquee reveal" aria-label="Current partner logos, auto-scrolling">
        <div className="marquee-track">
          {currentTrack.map((logo, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={logo.src} alt={logo.alt} title={logo.alt} loading="lazy" />
          ))}
        </div>
      </div>

      {/* ---- Former Partners: small, live-scrolling marquee ---- */}
      <div className="former-head">
        <span className="section-tag" style={{ justifyContent: "center", display: "flex" }}>
          Legacy Relationships
        </span>
        <h3>Former Partners</h3>
      </div>
      <div className="marquee former-marquee" aria-label="Former partner logos, auto-scrolling">
        <div className="marquee-track">
          {formerTrack.map((logo, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={logo.src} alt={logo.alt} loading="lazy" />
          ))}
        </div>
      </div>
    </>
  );
}
