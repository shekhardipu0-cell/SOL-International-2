const GALLERY = [
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_6330-1-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/05/614550321_1726241862055960_6086716174005999445_n.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/05/492140016_1493786748634807_4611157517176754437_n.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_6583-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_6577-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_6544-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_6328-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_6301-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_5945-1-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_5959-1-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/IMG_5981-scaled.jpg",
  "https://solint-bd.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-10-at-10.58.28-AM.jpeg",
];

export default function GalleryGrid() {
  return (
    <div className="gallery-grid">
      {GALLERY.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={src} alt={`SOL International — gallery photo ${i + 1}`} loading="lazy" />
      ))}
    </div>
  );
}
