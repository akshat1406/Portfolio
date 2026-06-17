import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Marquee from '../components/Marquee';
import Footer from '../components/Footer';

const COMPETENCIES = [
  'Operations Management', 'Business Development', 'Vendor Coordination',
  'Pricing Strategy', 'P&L Management', 'B2B Partnerships',
  'Workforce Supervision', 'Customer Retention', 'Market Research',
  'Route-Based Pricing', 'QR Payment Systems', 'Financial Analysis',
  'Supply Chain', 'Entrepreneurship', 'Inventory Management', 'FIFO Dispatch'
];

/* ─── Shared reveal hook ─── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─── Animated counter ─── */
function CountUp({ target, suffix = '', prefix = '' }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const numTarget = parseFloat(target);
        const isDecimal = String(target).includes('.');
        const duration = 1600;
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          const cur = numTarget * ease;
          setValue(isDecimal ? cur.toFixed(1) : Math.floor(cur));
          if (t < 1) requestAnimationFrame(tick);
          else setValue(target);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{prefix}{value}{suffix}</span>;
}

/* ─── Hero ─── */
function HeroSection() {
  const nameRef = useRef(null);
  const tagRef = useRef(null);
  const headRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const els = [tagRef, headRef, subRef, ctaRef];
    if (nameRef.current) {
      nameRef.current.style.opacity = '0';
      nameRef.current.style.transform = 'translateY(30px)';
      setTimeout(() => {
        if (nameRef.current) {
          nameRef.current.style.transition = 'all 1s cubic-bezier(.23,1,.32,1)';
          nameRef.current.style.opacity = '1';
          nameRef.current.style.transform = 'translateY(0)';
        }
      }, 100);
    }
    els.forEach((r, i) => {
      if (r.current) {
        r.current.style.opacity = '0';
        r.current.style.transform = 'translateY(40px)';
        setTimeout(() => {
          if (r.current) {
            r.current.style.transition = 'opacity 0.9s cubic-bezier(.23,1,.32,1), transform 0.9s cubic-bezier(.23,1,.32,1)';
            r.current.style.opacity = '1';
            r.current.style.transform = 'translateY(0)';
          }
        }, 300 + i * 150);
      }
    });
  }, []);

  return (
    <section style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Left panel */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 4rem 5rem 3rem',
        borderRight: '1px solid var(--border)',
        position: 'relative',
      }}>

        <div ref={tagRef}>
          <div style={{
            fontSize: '0.68rem', letterSpacing: '0.24em', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: '2rem',
            display: 'flex', alignItems: 'center', gap: '0.8rem'
          }}>
            <span style={{ display: 'inline-block', width: '28px', height: '2px', background: 'var(--accent)', borderRadius: '2px', flexShrink: 0 }} />
            BBA Finance · St. Xavier's College, Kolkata
          </div>
        </div>

        <div ref={headRef}>
          <h1 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(3.2rem, 7vw, 7.5rem)',
            fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.025em',
            color: 'var(--white)', marginBottom: '2.5rem'
          }}>
            Akshat<br />
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Ojas</span><br />
            Shah
          </h1>
        </div>

        <div ref={subRef}>
          <p style={{
            maxWidth: '380px', fontSize: '0.92rem', lineHeight: 1.8,
            color: 'var(--white-dim)', marginBottom: '2.5rem'
          }}>
            Entrepreneur · Operations Manager · Business Developer.
            Building ventures that deliver measurable results — from the
            ground up.
          </p>
        </div>

        <div ref={ctaRef} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/work" className="btn"><span>View Experience</span><span>→</span></Link>
          <Link to="/about" className="btn btn-accent"><span>About Me</span></Link>
        </div>
      </div>

      {/* Right panel — stats + info */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 3rem 5rem 4rem',
      }}>
        <div ref={nameRef} style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {/* Large number accent */}
          <div style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(8rem, 18vw, 18rem)',
            fontWeight: 900, lineHeight: 1, letterSpacing: '-0.05em',
            color: 'var(--accent)', opacity: 0.06,
            position: 'absolute', top: '15%', right: '3rem',
            userSelect: 'none', pointerEvents: 'none'
          }}>21</div>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--border)', border: '1px solid var(--border)' }}>
            {[
              { num: '90%', label: 'Repeat Customer Rate', sub: 'Global Getaways' },
              { num: '200+', label: 'Cartons / Truck', sub: 'Shah Impex' },
              { num: '2+', label: 'Years Entrepreneurship', sub: 'Founded Travel Agency' },
              { num: '30', label: 'New Shops Added', sub: 'Aparna Agency Internship' },
            ].map((s, i) => (
              <div key={i} style={{
                padding: '2rem', background: 'var(--bg-2)',
                borderBottom: i < 2 ? '1px solid var(--border)' : 'none'
              }}>
                <div style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.5rem', fontWeight: 900, lineHeight: 1,
                  color: 'var(--accent)', marginBottom: '0.5rem'
                }}>{s.num}</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--white)', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>{s.label}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--white-dim)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Education badge */}
          <div style={{
            padding: '1.5rem 2rem',
            border: '1px solid var(--border)',
            background: 'var(--bg-2)',
            display: 'flex', alignItems: 'center', gap: '1.5rem'
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '50%',
              background: 'var(--accent-dim)',
              border: '1.5px solid var(--accent-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.2rem', flexShrink: 0
            }}>🎓</div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--white)', marginBottom: '0.2rem' }}>
                BMS (Hons.) — Finance
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--white-dim)', letterSpacing: '0.06em' }}>
                St. Xavier's College, Kolkata · 2022–2025 · 63.9%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        zIndex: 5
      }}>
        <div style={{ width: '1px', height: '50px', background: 'var(--border)', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '40%',
            background: 'var(--accent)', animation: 'scrollDot 2s cubic-bezier(.23,1,.32,1) infinite'
          }} />
        </div>
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--white-dim)' }}>scroll</span>
        <style>{`@keyframes scrollDot { 0%{top:-40%} 100%{top:140%} }`}</style>
      </div>
    </section>
  );
}

/* ─── Venture Card Row ─── */
function VentureRow({ num, title, role, period, tags, index }) {
  const ref = useReveal(0.1);
  return (
    <div className="project-item reveal" ref={ref} style={{ animationDelay: `${index * 0.12}s` }}>
      <div className="project-num">{num}</div>
      <div className="project-info">
        <div className="project-title">{title}</div>
        <div className="project-meta">{role} · {period}</div>
        <div className="project-tags">
          {tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </div>
      <div className="project-arrow">↗</div>
    </div>
  );
}

/* ─── Ventures Section ─── */
function VenturesSection() {
  const titleRef = useReveal();
  const ventures = [
    { num: '01', title: 'Global Getaways — Travel Agency', role: 'Founder', period: 'Feb 2023–May 2025', tags: ['Entrepreneurship', 'B2B Partnerships', 'Pricing Strategy', 'P&L'] },
    { num: '02', title: 'Shah Impex, Ahmedabad', role: 'Management Trainee', period: 'Aug 2025–May 2026', tags: ['Operations', 'Vendor Management', 'Logistics', 'Workforce'] },
    { num: '03', title: 'Aparna Agency Pvt. Ltd., Kolkata', role: 'Business Development Intern', period: 'Dec 2023–Jun 2024', tags: ['Business Development', 'Market Expansion', 'Retail Operations'] },
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="work-header">
          <div>
            <div className="section-label">Featured Experience</div>
            <h2 className="section-title reveal" ref={titleRef}>Key Ventures &amp; Roles</h2>
          </div>
          <Link to="/work" className="btn" style={{ alignSelf: 'flex-end' }}>
            <span>Full Experience</span><span>→</span>
          </Link>
        </div>
        <div className="project-list">
          {ventures.map((v, i) => <VentureRow key={v.num} {...v} index={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ─── Value Pillars ─── */
function PillarsSection() {
  const ref = useReveal(0.1);
  const pillars = [
    { icon: '⚙️', title: 'Operations Excellence', desc: 'FIFO dispatch systems, 200+ carton/truck logistics, zero idle-time workforce management at Shah Impex.' },
    { icon: '🚀', title: 'Entrepreneurial Drive', desc: 'Founded Global Getaways at 19 — near-zero fixed cost model, 80–90% repeat rate, 15-day credit system.' },
    { icon: '🤝', title: 'Business Development', desc: '30 new retail shops onboarded, QR payment transitions delivering 20% efficiency gains at Aparna Agency.' },
    { icon: '💹', title: 'Strategic Pricing', desc: 'Differential pricing across customer segments, route-based fares, and B2B vendor partnerships for margin maximisation.' },
  ];
  return (
    <section className="section" style={{ paddingTop: '0' }}>
      <div className="container">
        <div style={{ marginBottom: '4rem' }} className="reveal" ref={ref}>
          <div className="section-label">What I Bring</div>
          <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Core Value Pillars</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1px', background: 'var(--border)', border: '1px solid var(--border)' }}>
          {pillars.map((p, i) => {
            const pRef = useReveal(0.05);
            return (
              <div
                key={i}
                className="reveal"
                ref={pRef}
                style={{
                  padding: '2.5rem', background: 'var(--bg)',
                  animationDelay: `${i * 0.1}s`,
                  transition: 'background 0.3s !important',
                  cursor: 'default'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--bg)'}
              >
                <div style={{ fontSize: '2rem', marginBottom: '1.2rem' }}>{p.icon}</div>
                <div style={{
                  fontFamily: 'var(--font-serif)', fontSize: '1.15rem',
                  fontWeight: 700, color: 'var(--white)', marginBottom: '0.8rem'
                }}>{p.title}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--white-dim)', lineHeight: 1.7 }}>{p.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Page ─── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <Marquee items={COMPETENCIES} />
      <VenturesSection />
      <PillarsSection />
      <Footer />
    </>
  );
}
