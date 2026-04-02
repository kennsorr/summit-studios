import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/" className="footer__logo">
              <span className="footer__logo-icon">S</span>
              Summit Studios
            </Link>
            <p>
              We partner with ambitious businesses to craft data-driven strategies
              and build digital experiences that deliver measurable growth.
            </p>
            <div className="footer__social">
              <a href="#" aria-label="Twitter">
                ↗
              </a>
              <a href="#" aria-label="LinkedIn">
                in
              </a>
              <a href="#" aria-label="Facebook">
                f
              </a>
              <a href="#" aria-label="YouTube">
                ▶
              </a>
            </div>
          </div>
          <div>
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="footer__heading">Services</h4>
            <ul className="footer__links">
              <li>
                <Link href="/services#digital-marketing">Digital Marketing</Link>
              </li>
              <li>
                <Link href="/services#web-development">Web Development</Link>
              </li>
              <li>
                <Link href="/services#web-development">App Development</Link>
              </li>
              <li>
                <Link href="/services">Consulting</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="footer__heading">Legal</h4>
            <ul className="footer__links">
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms-of-service">Terms of Service</Link>
              </li>
              <li>
                <Link href="/cookie-policy">Cookie Policy</Link>
              </li>
              <li>
                <Link href="/disclaimer">Disclaimer</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Summit Studios. All rights reserved.</span>
          <div className="footer__bottom-links">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-of-service">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
