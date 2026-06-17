import { useEffect, useRef } from 'react';
import Footer from '../components/Footer';

/* ─── CV Data ─── */
const EXPERIENCE = [
  {
    company: 'Shah Impex',
    location: 'Ahmedabad',
    role: 'Management Trainee',
    period: 'Aug 2025 – May 2026',
    departments: [
      {
        name: 'Operations Management',
        bullets: [
          'Managed warehouse operations, dispatching 200 cartons/truck across 2–3 weekly deliveries',
          'Enforced FIFO dispatch, eliminating stock mix-ups and ensuring accurate order fulfilment',
        ]
      },
      {
        name: 'Vendor & Supplier Coordination',
        bullets: [
          'Coordinated with 3–4 suppliers for payment follow-ups, maintaining zero delays over 6 months',
          'Implemented early payment incentives for suppliers, accelerating payment cycles by 5–7 days',
        ]
      },
      {
        name: 'Workforce Supervision',
        bullets: [
          'Supervised 15–20 workers, ensuring zero idle time and damage-free loading operations',
          'Established clear responsibility during loading operations, reducing coordination gaps on ground',
        ]
      }
    ],
    tags: ['Operations Management', 'FIFO Dispatch', 'Vendor Coordination', 'Workforce Supervision', 'Logistics'],
  },
  {
    company: 'Global Getaways',
    location: 'Travel Agency',
    role: 'Founder',
    period: 'Feb 2023 – May 2025',
    departments: [
      {
        name: 'Business Development & Operations',
        bullets: [
          'Managed end-to-end booking process, ensuring seamless customer experience',
          'Operated a travel venture with around 30–40 customers, achieving 80–90% repeat customer rate',
          'Ran a near-zero fixed cost model, maximising net margins on every booking',
          'Introduced a 15-day credit system, built customer trust and improved year-on-year conversion',
        ]
      },
      {
        name: 'Partnerships & Pricing',
        bullets: [
          'Built and managed partnerships with 7–8 B2B vendors, enabling competitive pricing for bookings',
          'Implemented differential pricing across customer segments, improving sales conversions',
          'Leveraged route-based pricing on popular destinations to maximise booking volumes',
        ]
      },
      {
        name: 'Growth & Marketing',
        bullets: [
          'Designed price-led posters showcasing route-specific fares, driving majority of customer inquiries',
          'Grew customer base through word-of-mouth referrals from customers',
          'Ran festive and seasonal fare campaigns, driving higher inquiries during peak travel periods',
        ]
      }
    ],
    tags: ['Entrepreneurship', 'B2B Partnerships', 'Pricing Strategy', 'Marketing', 'P&L Management', 'Customer Retention'],
  },
  {
    company: 'Aparna Agency Pvt. Ltd.',
    location: 'Kolkata',
    role: 'Business Development Intern',
    period: 'Dec 2023 – Jun 2024',
    departments: [
      {
        name: 'Business Development',
        bullets: [
          'Conducted market visits and added 30 new shops to the customer base, increasing customer base',
          'Transitioned retail outlets from cash to QR payments, improving transaction efficiency by 20%',
          'Improved shop conversion efficiency during market visits by 10–12%',
        ]
      },
      {
        name: 'Operations Support',
        bullets: [
          'Coordinated with company officials on priority products, reducing damaged inventory by 10%',
          'Reduced reporting lag to same-day updates, enabling quicker tracking of sales and stock',
          'Tracked 5–6 priority SKUs daily, ensuring timely rotation and reduced expiry risk',
        ]
      }
    ],
    tags: ['Business Development', 'Market Research', 'Retail Operations', 'Inventory Management', 'QR Payments'],
  }
];

const EDUCATION = [
  {
    institution: 'St. Xavier\'s College, Kolkata',
    degree: 'Bachelors of Management Studies (Hons.) — Finance',
    period: '2022 – 2025',
    score: '63.9%',
    location: 'Kolkata, West Bengal'
  },
  {
    institution: 'Delhi Public School, Ruby Park',
    degree: 'Class XII — CBSE',
    period: '2022',
    score: '90%',
    location: 'Kolkata, West Bengal'
  },
  {
    institution: 'Delhi Public School, Ruby Park',
    degree: 'Class X — CBSE',
    period: '2020',
    score: '86.4%',
    location: 'Kolkata, West Bengal'
  },
];

const RESPONSIBILITIES = [
  {
    org: 'Xavier\'s Management Society (XMS)',
    role: 'Event Organiser',
    period: '2022–23',
    desc: 'Contributed to organising X-Confero, a national-level debating event with 100+ participants from colleges across India, as part of a 12-member team.'
  }
];

const EXTRACURRICULARS = [
  { activity: 'Cricket', detail: '2nd Division Cricket representing Friends Sporting Union Club', year: '2021' },
  { activity: 'Cricket', detail: 'U18 CAB Cricket Tournament representing Friends Sporting Union Club', year: '2019' },
];

const SKILLS_GRID = [
  { cat: 'Operations & Logistics', icon: '⚙️', items: ['Warehouse Management', 'FIFO Dispatch', 'Supply Chain', 'Inventory Tracking', 'Workforce Supervision'] },
  { cat: 'Sales & Business Dev.', icon: '📈', items: ['Market Expansion', 'B2B Partnerships', 'Customer Acquisition', 'Retail Sales', 'Conversion Optimisation'] },
  { cat: 'Financial Management', icon: '💹', items: ['P&L Optimisation', 'Cost Management', 'Pricing Strategy', 'Credit Systems', 'Margin Maximisation'] },
  { cat: 'Vendor Management', icon: '🤝', items: ['Supplier Coordination', 'Payment Follow-ups', 'Early Payment Incentives', 'Vendor Negotiation'] },
  { cat: 'Marketing & Growth', icon: '🚀', items: ['Campaign Management', 'Route-Based Pricing', 'Word-of-Mouth Growth', 'Festive Campaigns', 'Poster Design'] },
  { cat: 'Digital Payments', icon: '📲', items: ['QR Payment Systems', 'Cash to Digital Transition', 'Transaction Efficiency', 'Sales Tracking'] },
];

/* ─── Reveal hook ─── */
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

/* ─── Experience Block ─── */
function ExpBlock({ exp, index }) {
  const ref = useReveal();
  return (
    <div className="reveal" ref={ref} style={{ animationDelay: `${index * 0.15}s` }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr auto',
        alignItems: 'start', gap: '2rem',
        padding: '3rem 0', borderTop: '1px solid var(--border)'
      }}>
        {/* Left: header */}
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
            <h3 style={{
              fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)',
              fontWeight: 700, color: 'var(--white)'
            }}>{exp.company}</h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--white-dim)', letterSpacing: '0.1em' }}>{exp.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2rem' }}>
            <span style={{
              fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--accent)', fontWeight: 500
            }}>{exp.role}</span>
          </div>
        </div>
        <div style={{
          fontSize: '0.72rem', color: 'var(--white-dim)', letterSpacing: '0.1em',
          whiteSpace: 'nowrap', paddingTop: '0.3rem'
        }}>{exp.period}</div>
      </div>

      {/* Departments */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        {exp.departments.map((dept, di) => (
          <div key={di} style={{
            padding: '1.5rem',
            background: 'var(--bg-2)',
            border: '1px solid var(--border)',
            borderLeft: '2px solid var(--accent)'
          }}>
            <div style={{
              fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--accent)', marginBottom: '0.8rem', fontWeight: 500
            }}>{dept.name}</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {dept.bullets.map((b, bi) => (
                <li key={bi} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--white-dim)', lineHeight: 1.65 }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.2rem' }}>›</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="project-tags" style={{ paddingBottom: '1rem' }}>
        {exp.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
    </div>
  );
}

/* ─── Education Row ─── */
function EduRow({ edu, index }) {
  const ref = useReveal();
  return (
    <div className="reveal" ref={ref}
      style={{
        animationDelay: `${index * 0.1}s`,
        display: 'grid', gridTemplateColumns: '1fr auto',
        alignItems: 'center', gap: '2rem',
        padding: '2rem 1.5rem', borderBottom: '1px solid var(--border)',
        borderRadius: '4px', transition: 'background 0.3s !important',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-dim)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      <div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--white)', marginBottom: '0.3rem' }}>{edu.institution}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--white-dim)', marginBottom: '0.2rem' }}>{edu.degree}</div>
        <div style={{ fontSize: '0.68rem', color: 'var(--white-dim)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{edu.location}</div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 900, color: 'var(--accent)', lineHeight: 1 }}>{edu.score}</div>
        <div style={{ fontSize: '0.68rem', color: 'var(--white-dim)', letterSpacing: '0.1em', marginTop: '0.3rem' }}>{edu.period}</div>
      </div>
    </div>
  );
}

/* ─── Skill Card ─── */
function SkillCard({ cat, index }) {
  const ref = useReveal(0.05);
  return (
    <div className="reveal skill-card" ref={ref} style={{
      padding: '2rem',
      borderRight: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      animationDelay: `${index * 0.08}s`,
      cursor: 'default'
    }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-dim)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ fontSize: '1.6rem', marginBottom: '0.8rem' }}>{cat.icon}</div>
      <div style={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem', fontWeight: 500 }}>{cat.cat}</div>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        {cat.items.map(item => (
          <li key={item} style={{ display: 'flex', gap: '0.4rem', alignItems: 'flex-start', fontSize: '0.82rem', color: 'var(--white)' }}>
            <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.1rem', fontSize: '0.75rem' }}>▸</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── Page ─── */
export default function About() {
  const heroRef = useRef(null);
  const photoRef = useRef(null);

  useEffect(() => {
    [heroRef, photoRef].forEach((r, i) => {
      if (r.current) {
        r.current.style.opacity = '0';
        r.current.style.transform = i === 0 ? 'translateY(60px)' : 'translateY(40px)';
        setTimeout(() => {
          if (r.current) {
            r.current.style.transition = 'all 1s cubic-bezier(.23,1,.32,1)';
            r.current.style.opacity = '1';
            r.current.style.transform = 'translateY(0)';
          }
        }, 150 + i * 200);
      }
    });
  }, []);

  const expRef = useReveal();
  const eduRef = useReveal();
  const skillsRef = useReveal();
  const posRef = useReveal();
  const extraRef = useReveal();

  return (
    <>
      {/* ── Hero ── */}
      <div style={{
        minHeight: '65vh', display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        borderBottom: '1px solid var(--border)',
        position: 'relative', overflow: 'hidden'
      }}>

        {/* Left — headline */}
        <div ref={heroRef} style={{
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '0 4rem 5rem 3rem', borderRight: '1px solid var(--border)'
        }}>
          <div style={{ fontSize: '0.68rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <span style={{ display: 'inline-block', width: '24px', height: '2px', background: 'var(--accent)', borderRadius: '2px', flexShrink: 0 }} />
            About Me
          </div>
          <h1 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 6vw, 6.5rem)',
            fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.025em',
            color: 'var(--white)', marginBottom: '2.5rem'
          }}>
            Turning insight<br />
            into <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>measurable</em><br />
            results.
          </h1>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="mailto:akshatshah504@gmail.com" className="btn"><span>Get in Touch</span><span>→</span></a>
          <a
            href="/UPDATED CV_2026.pdf"
            download="Akshat_Ojas_Shah_CV.pdf"
            className="btn btn-accent"
          >
            <span>Download CV</span><span>↓</span>
          </a>
          <a
            href="/UPDATED CV_2026.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            <span>View CV</span><span>↗</span>
          </a>
          </div>
        </div>

        {/* Right — monogram + bio */}
        <div ref={photoRef} style={{
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '0 3rem 5rem 4rem', gap: '2.5rem'
        }}>
          {/* Monogram */}
          <div style={{
            width: '100px', height: '100px', borderRadius: '50%',
            border: '2px solid var(--accent-border)',
            background: 'var(--bg-2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative'
          }}>
            <span style={{
              fontFamily: 'var(--font-serif)', fontSize: '2.5rem',
              fontWeight: 900, color: 'var(--accent)', lineHeight: 1
            }}>AO</span>
          </div>

          <div>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)',
              fontWeight: 700, lineHeight: 1.35, marginBottom: '1.5rem', color: 'var(--white)'
            }}>
              I build business ventures that deliver real, measurable results — from operations to growth.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--white-dim)', fontSize: '0.88rem', lineHeight: 1.8 }}>
              <p>
                I'm Akshat Ojas Shah — a 21-year-old BBA (Finance Hons.) graduate from St. Xavier's College, Kolkata. I've founded a travel agency, run warehouse operations, and driven business development across retail.
              </p>
              <p>
                At Global Getaways, I built a near-zero fixed-cost business model with an 80–90% repeat customer rate. At Shah Impex, I managed end-to-end logistics for 15–20 workers dispatching 200+ cartons per truck. At Aparna Agency, I onboarded 30 new shops and led QR payment transitions.
              </p>
              <p>
                Outside work, I've played 2nd Division Cricket and represented my college in the Xavier's Management Society.
              </p>
            </div>
          </div>

          {/* Quick facts */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[
              { label: 'Age', val: '21' },
              { label: 'Degree', val: 'BBA Finance' },
              { label: 'Location', val: 'Kolkata' },
            ].map(f => (
              <div key={f.label}>
                <div style={{ fontSize: '0.6rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--white-dim)', marginBottom: '0.3rem' }}>{f.label}</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--white)', fontWeight: 500 }}>{f.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Work Experience ── */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '3rem' }} className="reveal" ref={expRef}>
            <div className="section-label">Professional Journey</div>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Work Experience</h2>
          </div>
          {EXPERIENCE.map((exp, i) => <ExpBlock key={i} exp={exp} index={i} />)}
        </div>
      </section>

      {/* ── Education ── */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ marginBottom: '3rem' }} className="reveal" ref={eduRef}>
            <div className="section-label">Academic Background</div>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Education</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {EDUCATION.map((edu, i) => <EduRow key={i} edu={edu} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ marginBottom: '3rem' }} className="reveal" ref={skillsRef}>
            <div className="section-label">Expertise</div>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Skills &amp; Competencies</h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '0',
            border: '1px solid var(--border)'
          }}>
            {SKILLS_GRID.map((cat, i) => <SkillCard key={i} cat={cat} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── Position of Responsibility ── */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ marginBottom: '3rem' }} className="reveal" ref={posRef}>
            <div className="section-label">Leadership</div>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Position of Responsibility</h2>
          </div>
          {RESPONSIBILITIES.map((r, i) => {
            const rRef = useReveal();
            return (
              <div key={i} className="reveal" ref={rRef} style={{
                display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem',
                padding: '2.5rem', border: '1px solid var(--border)',
                borderLeft: '3px solid var(--accent)',
                background: 'var(--bg-2)',
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--white)', marginBottom: '0.4rem' }}>{r.org}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>{r.role}</div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--white-dim)', lineHeight: 1.7 }}>{r.desc}</p>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--white-dim)', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{r.period}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Extracurriculars ── */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ marginBottom: '3rem' }} className="reveal" ref={extraRef}>
            <div className="section-label">Beyond the Classroom</div>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Extracurricular Activities</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {EXTRACURRICULARS.map((ex, i) => {
              const exRef = useReveal(0.1);
              return (
                <div key={i} className="reveal" ref={exRef} style={{
                  animationDelay: `${i * 0.1}s`,
                  padding: '2rem',
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', gap: '1.5rem',
                  transition: 'background 0.3s, border-color 0.3s, transform 0.4s cubic-bezier(0.175,0.885,0.32,1.1) !important',
                  cursor: 'default'
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-dim)'; e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{ fontSize: '2rem', flexShrink: 0 }}>🏏</div>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--white)', marginBottom: '0.3rem' }}>{ex.detail}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{ex.year}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
