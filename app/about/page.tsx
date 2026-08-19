import type { Metadata } from "next";
import Link from "next/link";
import { totalProductCount } from "@/lib/products";

export const metadata: Metadata = {
  title: "About Us — SOL International",
  description:
    "SOL International began operations in Bangladesh in 2007 and was incorporated as SOL International (Pvt.) Limited in 2013 — a leading trading and distribution group serving pharmaceutical, nutraceutical and industrial clients.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
          <div className="eyebrow">About Us &middot; Since 2007 &middot; SOL — Save Our Life</div>
          <h1>Reliability, integrity, <em className="grad">technical expertise.</em></h1>
          <p>
            SOL International represents world-renowned chemical manufacturers,
            focused on the sales, marketing and distribution of basic and
            specialty chemicals across diverse industries in Bangladesh.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section>
        <div className="wrap why-grid">
          <div className="reveal">
            <div className="section-tag">Our Story</div>
            <h2>Nearly two decades of trusted distribution.</h2>
            <p className="section-desc" style={{ marginBottom: 18 }}>
              SOL International began its operations in Bangladesh in 2007,
              headquartered in the capital city of Dhaka. Originally established
              as SOL International, the company expanded steadily over the years
              and, in 2013, was formally incorporated as a private limited
              company under the name SOL International (Pvt.) Limited — a
              significant step in strengthening its corporate structure and
              commitment to long-term growth and excellence.
            </p>
            <p className="section-desc">
              Guided by a dynamic Board of Directors and supported by a team of
              experienced professionals, SOL International has built a strong
              reputation for reliability, integrity, and technical expertise,
              representing world-renowned chemical manufacturers across
              Bangladesh.
            </p>
          </div>
          <ul className="timeline reveal">
            <li>
              <b>2007</b>
              <h4>SOL International Founded</h4>
              <p>Operations begin in Dhaka, distributing basic and specialty chemicals sourced from global manufacturers.</p>
            </li>
            <li>
              <b>2013</b>
              <h4>Incorporated as a Private Limited Company</h4>
              <p>Formally incorporated as SOL International (Pvt.) Limited, strengthening its corporate structure for long-term growth.</p>
            </li>
            <li>
              <b>2017</b>
              <h4>TP International Launched</h4>
              <p>Sister concern TP International begins trading operations, becoming a trusted name in chemical distribution.</p>
            </li>
            <li>
              <b>Today</b>
              <h4>{totalProductCount}+ Verified Product Lines</h4>
              <p>A CAS &amp; HS-documented catalog spanning APIs, excipients, nutraceuticals and industrial salts.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Group Overview */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head reveal">
            <div className="section-tag">Our Group Overview</div>
            <h2>One of Bangladesh&apos;s leading trading &amp; distribution groups.</h2>
            <p className="section-desc">
              SOL Group operates through three core divisions, representing
              globally reputed suppliers and serving a wide spectrum of
              industries across Bangladesh.
            </p>
          </div>

          <div className="group-stat reveal">
            <b>USD 22.03M</b>
            <span>SOL Group sales, 2025</span>
          </div>

          <div className="group-grid reveal">
            <div className="group-card">
              <span className="g-num">01</span>
              <h4>Non-Regulated Industry Chemicals</h4>
              <p>Basic and specialty chemicals distributed to nutraceutical, food and general industrial clients.</p>
            </div>
            <div className="group-card">
              <span className="g-num">02</span>
              <h4>Regulated Industry Chemicals</h4>
              <p>APIs and pharmaceutical excipients supplied under strict documentation for regulated manufacturing.</p>
            </div>
            <div className="group-card">
              <span className="g-num">03</span>
              <h4>Customs Clearing &amp; Forwarding</h4>
              <p>End-to-end import logistics and customs clearance through sister concern Iqbal Agencies (Pvt.) Ltd.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sister concerns / Trading operations */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap trading-grid">
          <div className="reveal">
            <div className="section-tag">Sister Concerns</div>
            <h2>Trading Operations — TP International</h2>
            <p className="section-desc" style={{ marginBottom: 18 }}>
              Through its sister concerns — TP International (engaged in
              chemical import and distribution) and Iqbal Agencies (Pvt.) Ltd.
              (a leading customs clearing and forwarding agent) — SOL
              International provides a comprehensive supply chain solution,
              ensuring seamless product availability, efficient logistics, and
              responsive customer support.
            </p>
            <p className="section-desc">
              TP International has been a trusted name in Bangladesh&apos;s
              chemical distribution sector since 2017, serving small and
              mid-scale customers directly from ex-stock inventory with a
              technically trained sales team offering personalised,
              application-oriented support.
            </p>
          </div>
          <div className="trading-stats reveal">
            <div><span>Warehouse space</span><b>2,000 sq. ft.</b></div>
            <div><span>Reserved for regulated products</span><b>500 sq. ft.</b></div>
            <div><span>Trading arm since</span><b>2017</b></div>
            <div><span>Sales model</span><b>Ex-stock, direct to customer</b></div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head reveal">
            <div className="section-tag">Our Leadership</div>
            <h2>Guided by experience, trust, and vision.</h2>
          </div>
          <div className="leader-group reveal">
            <div className="leader-card">
              <div className="leader-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/team/anisuzzaman.png" alt="Md. Anisuzzaman" />
              </div>
              <div>
                <div className="leader-name">Md. Anisuzzaman</div>
                <div className="leader-role">Masters in Marketing</div>
                <p className="leader-bio">
                  29+ years of experience in sales &amp; marketing across
                  diversified industries. Former Marketing Manager at leading
                  local companies and Country Manager of an international
                  trading and distribution firm. Brings vast experience in
                  developing new agencies and product lines, with an excellent
                  relationship base among top management and key personnel
                  across industries.
                </p>
              </div>
            </div>

            <div className="report-line"><span>SOL Pharma Leadership Team — reporting line</span></div>

            <div className="team-grid">
              <div className="team-card">
                <div className="team-photo"><img src="/team/probir-chandra-saha.png" alt="Probir Chandra Saha" /></div>
                <div className="team-name">Probir Chandra Saha</div>
                <div className="team-role">Director</div>
                <div className="team-exp">Exp. 26 years | SOL 15+ years. Commercial &amp; business operations expert.</div>
              </div>
              <div className="team-card">
                <div className="team-photo"><img src="/team/shafiqul-islam.png" alt="Shafiqul Islam" /></div>
                <div className="team-name">Shafiqul Islam</div>
                <div className="team-role">Consultant — Technical</div>
                <div className="team-exp">Exp. 27+ years | SOL 3+ years. Expert in formulation &amp; quality.</div>
              </div>
              <div className="team-card">
                <div className="team-photo"><img src="/team/md-asaduzzaman.png" alt="Md. Asaduzzaman" /></div>
                <div className="team-name">Md. Asaduzzaman</div>
                <div className="team-role">Manager — Techno Commercial</div>
                <div className="team-exp">Exp. 8+ years | SOL 8+ years. Technical services &amp; principal handling.</div>
              </div>
              <div className="team-card">
                <div className="team-photo"><img src="/team/antor-hossain.png" alt="Antor Hossain" /></div>
                <div className="team-name">Antor Hossain</div>
                <div className="team-role">Manager — Techno Commercial</div>
                <div className="team-exp">Exp. 8+ years | SOL 8+ years. Technical services &amp; customer support.</div>
              </div>
              <div className="team-card">
                <div className="team-photo"><img src="/team/sourav-kumar-bhadra.png" alt="Sourav Kumar Bhadra" /></div>
                <div className="team-name">Sourav Kumar Bhadra</div>
                <div className="team-role">Asst. Manager — PD</div>
                <div className="team-exp">Exp. 8+ years | SOL 4+ years. Specialised in technical documentation.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="contact-panel reveal" style={{ gridTemplateColumns: "1fr", textAlign: "center", padding: "56px" }}>
            <div>
              <div className="section-tag" style={{ justifyContent: "center", display: "flex" }}>Moments</div>
              <h2>See a look back at our journey.</h2>
              <p className="section-desc" style={{ margin: "0 auto 28px" }}>
                Office, warehouse and field photos from our journey live on a
                dedicated Gallery page.
              </p>
              <Link href="/gallery" className="btn-primary">View Gallery</Link>
            </div>
          </div>
        </div>
      </section>

      {/* SOL Strength */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head reveal">
            <div className="section-tag">SOL Strength</div>
            <h2>What we bring to every partnership.</h2>
          </div>
          <div className="value-grid reveal">
            <div className="value-card">
              <h4>Skilled Professionals</h4>
              <p>Dedicated to adding value to customers through our skilled, techno-commercial sales team.</p>
            </div>
            <div className="value-card">
              <h4>Distribution-First</h4>
              <p>Core business built entirely on distribution — stock &amp; sale, with aggressive focus on top-line growth.</p>
            </div>
            <div className="value-card">
              <h4>Financially Strong</h4>
              <p>A financially strong organisation able to support volume commitments and consistent supply.</p>
            </div>
            <div className="value-card">
              <h4>Diversified Industries</h4>
              <p>Focused across pharmaceutical, nutraceutical and industrial verticals rather than a single dependency.</p>
            </div>
            <div className="value-card">
              <h4>Transparent Approach</h4>
              <p>A transparent, flexible and interactive approach to distribution with every partner and client.</p>
            </div>
            <div className="value-card">
              <h4>Code of Ethics</h4>
              <p>Strict adherence to a code of business ethics across every transaction and relationship.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="contact-panel reveal" style={{ gridTemplateColumns: "1fr", textAlign: "center", padding: "64px 56px" }}>
            <div>
              <h2>Want to know more about working with us?</h2>
              <p className="section-desc" style={{ margin: "0 auto 28px" }}>
                Reach out to our sourcing team — we&apos;ll walk you through our
                principal network and documentation process.
              </p>
              <Link href="/contact" className="btn-primary">Contact Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
