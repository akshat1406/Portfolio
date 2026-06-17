import { useEffect, useRef } from 'react';
import Footer from '../components/Footer';

const WORKS = [
  {
    id: 'shah-impex',
    num: '01',
    title: 'Shah Impex',
    subtitle: 'Management Trainee',
    category: 'Operations Management · Logistics',
    location: 'Ahmedabad',
    year: 'Aug 2025 – May 2026',
    type: 'Full-Time',
    color: 'rgba(201,168,76,0.04)',
    highlights: [
      { icon: '📦', metric: '200+', desc: 'Cartons dispatched per truck across 2–3 weekly deliveries' },
      { icon: '👷', metric: '15–20', desc: 'Workers supervised with zero idle time' },
      { icon: '🏭', metric: '6 months', desc: 'Zero payment delays across 3–4 supplier relationships' },
    ],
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
    id: 'global-getaways',
    num: '02',
    title: 'Global Getaways',
    subtitle: 'Founder',
    category: 'Entrepreneurship · Travel · Operations',
    location: 'Travel Agency',
    year: 'Feb 2023 – May 2025',
    type: 'Founded',
    color: 'rgba(201,168,76,0.04)',
    highlights: [
      { icon: '🔄', metric: '80–90%', desc: 'Repeat customer rate on travel bookings' },
      { icon: '🤝', metric: '7–8', desc: 'B2B vendor partnerships for competitive pricing' },
      { icon: '💳', metric: '15-day', desc: 'Credit system that boosted year-on-year conversion' },
    ],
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
          'Grew customer base through word-of-mouth referrals from satisfied customers',
          'Ran festive and seasonal fare campaigns, driving higher inquiries during peak travel periods',
        ]
      }
    ],
    tags: ['Entrepreneurship', 'B2B Partnerships', 'Pricing Strategy', 'P&L Management', 'Marketing', 'Customer Retention'],
  },
  {
    id: 'aparna-agency',
    num: '03',
    title: 'Aparna Agency Pvt. Ltd.',
    subtitle: 'Business Development Intern',
    category: 'Business Development · Retail Operations',
    location: 'Kolkata',
    year: 'Dec 2023 – Jun 2024',
    type: 'Internship',
    color: 'rgba(201,168,76,0.04)',
    highlights: [
      { icon: '🏪', metric: '30', desc: 'New shops added to the customer base via market visits' },
      { icon: '📲', metric: '20%', desc: 'Improvement in transaction efficiency through QR transitions' },
      { icon: '📊', metric: '10–12%', desc: 'Improved shop conversion efficiency during market visits' },
    ],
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
    tags: ['Business Development', 'Market Expansion', 'Retail Operations', 'QR Payments', 'Inventory Management'],
  },
  {
    id: 'xms',
    num: '04',
    title: "Xavier's Management Society",
    subtitle: 'Event Organiser — X-Confero',
    category: 'Leadership · Event Management',
    location: 'St. Xavier\'s College, Kolkata',
    year: '2022–2023',
    type: 'Responsibility',
    color: 'rgba(201,168,76,0.03)',
    highlights: [
      { icon: '🎤', metric: '100+', desc: 'Participants from colleges across India' },
      { icon: '👥', metric: '12', desc: 'Member core organising team' },
      { icon: '🏆', metric: 'National', desc: 'Level debating event — X-Confero' },
    ],
    departments: [
      {
        name: 'Event Organisation',
        bullets: [
          'Contributed to organising X-Confero, a national-level debating event with 100+ participants from colleges across India',
          'Worked as part of a 12-member core team managing logistics, scheduling, and participant coordination',
          'Handled on-ground operations ensuring smooth execution of the event across multiple rounds',
        ]
      }
    ],
    tags: ['Event Management', 'Leadership', 'Team Coordination', 'Communication', 'Operations'],
  },
  {
    id: 'cricket',
    num: '05',
    title: 'Cricket — Friends Sporting Union Club',
    subtitle: 'Competitive Cricketer',
    category: 'Extracurricular · Sports',
    location: 'Kolkata',
    year: '2019, 2021',
    type: 'Sports',
    color: 'rgba(201,168,76,0.03)',
    highlights: [
      { icon: '🏏', metric: '2nd Div', desc: 'Cricket representing Friends Sporting Union Club (2021)' },
      { icon: '🏅', metric: 'U18', desc: 'CAB Cricket Tournament representing Friends Sporting Union Club (2019)' },
      { icon: '🎯', metric: 'Team', desc: 'Player contributing to competitive cricket at club level' },
    ],
    departments: [
      {
        name: 'Achievements',
        bullets: [
          'Played 2nd Division Cricket representing Friends Sporting Union Club (2021)',
          'Played U18 CAB Cricket Tournament representing Friends Sporting Union Club (2019)',
        ]
      }
    ],
    tags: ['Cricket', 'Team Sports', 'Competitive', 'CAB Tournament', 'Friends Sporting Union Club'],
  },
];

/* ─── Reveal hook ─── */
function useReveal(threshold = 0.1) {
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

/* ─── Work Card ─── */
function WorkCard({ work, index }) {
  const ref = useReveal();

  return (
    <div className="reveal" ref={ref} style={{ animationDelay: `${index * 0.1}s` }}>
      {/* Card header bar */}
      <div style={{
        borderTop: '1px solid var(--border)',
        paddingTop: '3.5rem',
        paddingBottom: '2rem',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '80px 1fr auto',
          alignItems: 'start',
          gap: '2rem',
          marginBottom: '2.5rem'
        }}>
          {/* Number */}
          <div style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '3.5rem', fontWeight: 900, lineHeight: 1,
            color: 'var(--accent)', opacity: 0.25,
          }}>{work.num}</div>

          {/* Title block */}
          <div>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
              <span style={{
                fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase',
                color: 'var(--white)', background: 'var(--accent)', padding: '0.2rem 0.7rem',
                fontWeight: 600, borderRadius: '2px'
              }}>{work.type}</span>
              <span style={{ fontSize: '0.68rem', color: 'var(--white-dim)', letterSpacing: '0.08em' }}>{work.location}</span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
              fontWeight: 700, lineHeight: 1.1,
              color: 'var(--white)', marginBottom: '0.4rem'
            }}>{work.title}</h2>
            <div style={{ fontSize: '0.82rem', color: 'var(--accent)', letterSpacing: '0.08em', fontWeight: 500 }}>{work.subtitle}</div>
          </div>

          {/* Period */}
          <div style={{
            fontSize: '0.72rem', color: 'var(--white-dim)',
            letterSpacing: '0.1em', whiteSpace: 'nowrap',
            paddingTop: '0.5rem',
            textAlign: 'right'
          }}>
            <div style={{ marginBottom: '0.3rem' }}>{work.year}</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--accent)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>{work.category.split('·')[0].trim()}</div>
          </div>
        </div>

        {/* Key Highlights strip */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'var(--border)',
          border: '1px solid var(--border)',
          marginBottom: '2.5rem'
        }}>
          {work.highlights.map((h, hi) => (
            <div key={hi} style={{
              padding: '1.5rem', background: 'var(--bg-2)',
              display: 'flex', alignItems: 'flex-start', gap: '1rem'
            }}>
              <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{h.icon}</span>
              <div>
                <div style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem', fontWeight: 900, lineHeight: 1,
                  color: 'var(--accent)', marginBottom: '0.3rem'
                }}>{h.metric}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--white-dim)', lineHeight: 1.5 }}>{h.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Department details */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min(work.departments.length, 3)}, 1fr)`,
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {work.departments.map((dept, di) => (
            <div key={di} style={{
              padding: '1.5rem',
              background: work.color,
              border: '1px solid var(--border)',
              borderLeft: '2px solid var(--accent)',
            }}>
              <div style={{
                fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase',
                color: 'var(--accent)', marginBottom: '0.8rem', fontWeight: 600
              }}>{dept.name}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {dept.bullets.map((b, bi) => (
                  <li key={bi} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.81rem', color: 'var(--white-dim)', lineHeight: 1.65 }}>
                    <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.25rem' }}>›</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="project-tags">
          {work.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ─── Page ─── */
export default function Work() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (heroRef.current) {
      heroRef.current.style.opacity = '0';
      heroRef.current.style.transform = 'translateY(60px)';
      setTimeout(() => {
        if (heroRef.current) {
          heroRef.current.style.transition = 'all 0.9s cubic-bezier(.23,1,.32,1)';
          heroRef.current.style.opacity = '1';
          heroRef.current.style.transform = 'translateY(0)';
        }
      }, 100);
    }
  }, []);

  return (
    <>
      {/* Hero */}
      <div style={{
        minHeight: '55vh',
        display: 'flex', alignItems: 'flex-end',
        padding: '0 3rem 5rem',
        borderBottom: '1px solid var(--border)',
        position: 'relative', overflow: 'hidden'
      }}>

        <div ref={heroRef} style={{ maxWidth: '1400px', width: '100%', margin: '0 auto' }}>
          <div style={{
            fontSize: '0.68rem', letterSpacing: '0.24em', textTransform: 'uppercase',
            color: 'var(--accent)', marginBottom: '1.5rem',
            display: 'flex', alignItems: 'center', gap: '0.8rem'
          }}>
            <span style={{ display: 'inline-block', width: '24px', height: '2px', background: 'var(--accent)', borderRadius: '2px' }} />
            Experience &amp; Ventures
          </div>
          <h1 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(3rem, 9vw, 9rem)',
            fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.025em',
            color: 'var(--white)', marginBottom: '2.5rem'
          }}>
            Work &amp;<br />
            <em style={{ color: 'var(--accent)' }}>Ventures</em>
          </h1>
          {/* Summary stats */}
          <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {[
              { n: '3', l: 'Professional Roles' },
              { n: '1', l: 'Venture Founded' },
              { n: '2+', l: 'Years of Experience' },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 900, color: 'var(--accent)', lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--white-dim)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.3rem' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Works */}
      <section className="section">
        <div className="container">
          {WORKS.map((w, i) => <WorkCard key={w.id} work={w} index={i} />)}
        </div>
      </section>

      <Footer />
    </>
  );
}
