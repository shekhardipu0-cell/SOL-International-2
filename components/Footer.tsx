import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-col footer-brand">
            <span className="logo-word">SOL International</span>
            <p className="footer-acronym">SOL — Save Our Life</p>
            <p>
              Distribution partner for pharmaceutical, nutraceutical and industrial
              raw materials in Bangladesh — sourcing from globally reputed principals
              since 2007.
            </p>
          </div>
          <div className="footer-col">
            <h5>Navigate</h5>
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h5>Product Lines</h5>
            <Link href="/products?tab=apis">APIs</Link>
            <Link href="/products?tab=excipients">Excipients</Link>
            <Link href="/products?tab=nutra">Nutraceuticals</Link>
            <Link href="/products?tab=industrial">Industrial &amp; Salts</Link>
          </div>
          <div className="footer-col">
            <h5>Contact</h5>
            <a href="mailto:service@solint-bd.com">service@solint-bd.com</a>
            <a href="tel:+880258153028">+88-02-58153028</a>
            <p>House 15A, Road 16, Dhanmondi, Dhaka 1200</p>
          </div>
        </div>

        <div className="footer-row">
          <div className="logo-word">SOL International</div>
          <div className="footer-links">
            <a href="https://www.facebook.com/Solinternational2007/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.linkedin.com/company/sol-international-official/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          <div className="footer-copy">&copy; 2026 SOL International (Pvt) Ltd. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
