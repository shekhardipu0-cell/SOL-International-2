import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — SOL International",
  description:
    "Request a quotation from SOL International's sourcing team — compound, grade and volume, CAS & HS documented, response within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
          <div className="eyebrow">Contact Us</div>
          <h1>Let&apos;s talk <em className="grad">sourcing.</em></h1>
          <p>
            Tell us the compound, grade and volume you need — our sourcing team
            responds within one business day with pricing and documentation.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="contact-panel reveal">
            <div>
              <h2>Request a quotation</h2>
              <p className="section-desc" style={{ marginBottom: 28 }}>
                Share your requirement below, or reach us directly through the
                details on this page — our sourcing team responds within one
                business day.
              </p>
              <div className="contact-info">
                <div><b>Office</b>House 15A, Road # 16, Old #27, Dhanmondi R/A, Dhaka-1200, Bangladesh</div>
                <div><b>Phone</b><a href="tel:+880258153028">+88-02-58153028</a></div>
                <div><b>Email</b><a href="mailto:service@solint-bd.com">service@solint-bd.com</a></div>
              </div>
              <div className="social-row">
                <a href="https://www.facebook.com/Solinternational2007/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M14 8.5h2.5V5H14c-2.2 0-4 1.8-4 4v2.5H8V15h2v6h3.5v-6h2.6l.4-3.5H13.5V9c0-.55.45-.5 1-.5Z" stroke="#0B3B5C" strokeWidth="1.3" strokeLinejoin="round"/></svg>
                </a>
                <a href="https://www.linkedin.com/company/sol-international-official/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2.5" stroke="#0B3B5C" strokeWidth="1.3"/><circle cx="8.3" cy="8.5" r="1" fill="#0B3B5C"/><path d="M8.3 11v6M12 11v6M12 13.5c0-1.5 1-2.5 2.2-2.5S16.5 12 16.5 13.5V17" stroke="#0B3B5C" strokeWidth="1.3" strokeLinecap="round"/></svg>
                </a>
              </div>
            </div>
            <form>
              <div className="field"><label htmlFor="cname">Company name</label><input id="cname" type="text" placeholder="Your company" /></div>
              <div className="field"><label htmlFor="cemail">Email address</label><input id="cemail" type="email" placeholder="you@company.com" /></div>
              <div className="field"><label htmlFor="compound">Compound / product</label><input id="compound" type="text" placeholder="e.g. Cefuroxime Axetil" /></div>
              <div className="field"><label htmlFor="msg">Details</label><textarea id="msg" rows={3} placeholder="Volume, grade, delivery timeline"></textarea></div>
              <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Send Inquiry
              </button>
            </form>
          </div>

          <div className="map-frame reveal">
            <iframe
              src="https://www.google.com/maps?q=House+15A,+Road+16,+Dhanmondi,+Dhaka+1200,+Bangladesh&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SOL International office location"
            />
          </div>
        </div>
      </section>
    </>
  );
}
