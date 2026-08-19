import type { Metadata } from "next";
import Link from "next/link";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery — SOL International",
  description:
    "A look back at SOL International's journey — office, warehouse and field photos.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
          <div className="eyebrow">Gallery &middot; Moments</div>
          <h1>A look back at <em className="grad">our journey.</em></h1>
          <p>
            Office, warehouse and field photos from SOL International&apos;s
            day-to-day. Meet the leadership team on our{" "}
            <Link href="/about" style={{ color: "var(--teal)", textDecoration: "underline" }}>About Us</Link> page.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head reveal">
            <div className="section-tag">Gallery</div>
            <h2>Moments from our journey.</h2>
          </div>
          <div className="reveal">
            <GalleryGrid />
          </div>
        </div>
      </section>


      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="contact-panel reveal" style={{ gridTemplateColumns: "1fr", textAlign: "center", padding: "64px 56px" }}>
            <div>
              <h2>Want to know more about our team?</h2>
              <p className="section-desc" style={{ margin: "0 auto 28px" }}>
                Reach out and we&apos;ll connect you with the right person on our
                sourcing or technical team.
              </p>
              <Link href="/contact" className="btn-primary">Contact Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
