import Link from "next/link";
import PartnerLogos from "@/components/PartnerLogos";
import { categoryMeta, products, totalProductCount } from "@/lib/products";

export default function Home() {
  return (
    <>
      <div className="partners">
        <div className="wrap">
          <div className="section-head center reveal" style={{ marginBottom: 40 }}>
            <div className="section-tag">Trusted Global Partnerships</div>
            <h2>Sourced directly from the world&apos;s leading principals.</h2>
          </div>
        </div>
        <PartnerLogos />
      </div>

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Dhaka, Bangladesh &middot; Since 2007 &middot; CAS &amp; HS Verified</div>
            <h1>
              Sourcing partner for
              <br />
              <em className="grad">pharma, nutraceutical</em> &amp;
              <br />
              industrial raw materials.
            </h1>
            <p className="hero-sub">
              SOL International connects Bangladeshi manufacturers with globally
              reputed principals — every product line CAS-verified and HS-coded,
              backed by direct relationships with the world&apos;s leading suppliers.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn-primary">Request a Quote</Link>
              <Link href="/products" className="btn-ghost">Browse Product Catalog</Link>
            </div>
            <div className="hero-stats">
              <div className="stat"><b>{totalProductCount}+</b><span>Verified Product Lines</span></div>
              <div className="stat"><b>4</b><span>Core Product Categories</span></div>
              <div className="stat"><b>19yrs</b><span>Regional Distribution</span></div>
            </div>
          </div>

          <div className="coa-card reveal">
            <div className="coa-head">
              <span className="coa-head-title">Certificate of Analysis</span>
              <span className="coa-badge">Verified</span>
            </div>
            <div className="coa-body">
              <div className="coa-name">Cefuroxime Axetil USP/BP/EP</div>
              <div className="coa-formula">Amorphous &amp; Crystalline Grade</div>
              <div className="coa-row"><span className="k">CAS Number</span><span className="v">64544-07-6</span></div>
              <div className="coa-row"><span className="k">HS Code</span><span className="v">2941.90</span></div>
              <div className="coa-row"><span className="k">Category</span><span className="v">Cephalosporin API</span></div>
              <div className="coa-row"><span className="k">Sourced By</span><span className="v">SOL International</span></div>
              <div className="coa-status"><span className="dot"></span> Verification Status: Passed</div>
            </div>
          </div>
        </div>
      </section>

      <div className="trust">
        <div className="wrap">
          <span className="trust-item">Dhanmondi &middot; Dhaka</span>
          <span className="trust-item">Pharma Grade Sourcing</span>
          <span className="trust-item">Nutraceutical Ingredients</span>
          <span className="trust-item">Industrial &amp; Inorganic Salts</span>
          <span className="trust-item">Direct Principal Partnerships</span>
        </div>
      </div>

      <section id="products">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="section-tag">Product Portfolio</div>
            <h2>{totalProductCount}+ product lines. One verification standard.</h2>
            <p className="section-desc">
              Every line we distribute is CAS-registered and HS-coded before it
              reaches your facility — from bulk APIs to specialty nutraceutical
              extracts.
            </p>
          </div>
          <div className="cat-grid reveal">
            {(Object.keys(categoryMeta) as (keyof typeof categoryMeta)[]).map((key) => {
              const meta = categoryMeta[key];
              const list = products[key];
              return (
                <Link href={`/products?tab=${key}`} key={key} className="cat-card">
                  <span className="cat-tag">{meta.tag}</span>
                  <h3>{meta.label}</h3>
                  <p>{meta.blurb}</p>
                  <span className="cat-count">{list.length} SKUs listed</span>
                  <span className="cat-link">View catalog &rarr;</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section id="process" className="process">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="section-tag">How Sourcing Works</div>
            <h2>From inquiry to intake, fully documented.</h2>
            <p className="section-desc">
              A straight line from principal manufacturer to your warehouse, with
              a verification checkpoint at every handoff.
            </p>
          </div>
          <div className="flow reveal">
            <div className="flow-step">
              <div className="flow-tag">Inquiry</div>
              <h4>Specification Match</h4>
              <p>Share your required compound, grade and volume — we confirm availability against our principal network.</p>
            </div>
            <div className="flow-step">
              <div className="flow-tag">Verification</div>
              <h4>Documentation Check</h4>
              <p>CAS number, HS code and Certificate of Analysis are cross-verified before quotation is issued.</p>
            </div>
            <div className="flow-step">
              <div className="flow-tag">Logistics</div>
              <h4>Import &amp; Clearance</h4>
              <p>Freight and customs clearance handled end-to-end into Bangladesh.</p>
            </div>
            <div className="flow-step">
              <div className="flow-tag">Intake</div>
              <h4>Batch Handover</h4>
              <p>Full paper trail delivered with the shipment — ready for your QA team&apos;s own audit.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="why">
        <div className="wrap why-grid">
          <div className="reveal">
            <div className="section-tag">Why SOL International</div>
            <h2>Built for procurement teams who can&apos;t afford surprises.</h2>
            <p className="section-desc">
              Since 2007, we&apos;ve grown by adding value through our skilled
              professionals and a techno-commercial sales team focused on
              transparent, long-term partnerships.
            </p>
            <Link href="/about" className="btn-ghost" style={{ marginTop: 8 }}>More About Us &rarr;</Link>
          </div>
          <ul className="why-list reveal">
            <li>
              <span className="why-num">01</span>
              <div><h4>Direct Principal Relationships</h4><p>Core business built on distribution — no resale chains, every principal contracted directly.</p></div>
            </li>
            <li>
              <span className="why-num">02</span>
              <div><h4>Document-First Process</h4><p>CAS, HS code and CoA are checked before quotation, not after your order is placed.</p></div>
            </li>
            <li>
              <span className="why-num">03</span>
              <div><h4>Financially Strong &amp; Diversified</h4><p>A financially strong organisation with a portfolio spanning pharma, nutraceutical and industrial lines.</p></div>
            </li>
          </ul>
        </div>
      </section>

      <section id="contact-cta">
        <div className="wrap">
          <div className="contact-panel reveal" style={{ gridTemplateColumns: "1fr", textAlign: "center", padding: "64px 56px" }}>
            <div>
              <div className="section-tag" style={{ justifyContent: "center", display: "flex" }}>Get in Touch</div>
              <h2>Ready to request a quotation?</h2>
              <p className="section-desc" style={{ margin: "0 auto 28px" }}>
                Tell us the compound, grade and volume you need — our sourcing team
                responds within one business day.
              </p>
              <div className="hero-actions" style={{ justifyContent: "center" }}>
                <Link href="/contact" className="btn-primary">Contact Our Team</Link>
                <a href="mailto:service@solint-bd.com" className="btn-ghost">service@solint-bd.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
