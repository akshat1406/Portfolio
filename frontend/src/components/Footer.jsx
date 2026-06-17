import { Link } from 'react-router-dom';
import Clock from './Clock';

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

export default function Footer() {
  return (
    <>
      <section className="contact-section">
        <div>
          <div className="section-label" style={{ marginBottom: '1.5rem' }}>Let's create value together</div>
          <h2 className="contact-headline">
            Open to new<br />opportunities?
          </h2>
          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="mailto:akshatshah504@gmail.com" className="btn">
              <span>Say Hello</span>
              <span>↗</span>
            </a>
            <a
              href="/UPDATED CV_2026.pdf"
              download="Akshat_Ojas_Shah_CV.pdf"
              className="btn btn-accent"
            >
              <span>Download CV</span>
              <span>↓</span>
            </a>
            <a
              href="/UPDATED CV_2026.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <span>View CV</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className="contact-info">
          <div>
            <div className="contact-block-label">Email</div>
            <div className="contact-block-value">
              <a href="mailto:akshatshah504@gmail.com">akshatshah504@gmail.com</a>
            </div>
          </div>
          <div>
            <div className="contact-block-label">Phone</div>
            <div className="contact-block-value">
              <a href="tel:+919804223560">+91 9804223560</a>
            </div>
          </div>
          <Clock />
          <div>
            <div className="contact-block-label">Connect</div>
            <div className="socials">
              <a href="https://www.linkedin.com/in/akshat-ojas-shah/" target="_blank" rel="noreferrer" className="social-link">LinkedIn</a>
              <a href="mailto:akshatshah504@gmail.com" className="social-link">Email</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-bar">
        <div className="footer-copy">© 2026 Akshat Ojas Shah · All rights reserved</div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <Link to="/work" className="footer-cv-link">Experience</Link>
          <Link to="/about" className="footer-cv-link">About</Link>
          <a href={`${BACKEND}/api/cv/view`} target="_blank" rel="noreferrer" className="footer-cv-link">View CV ↗</a>
        </div>
      </footer>
    </>
  );
}
