import { useEffect, useState } from 'react';

const RADIUS = 60;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [nameVisible, setNameVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Reveal name after a short delay
    const nameTimer = setTimeout(() => setNameVisible(true), 500);

    // Progress counter
    let current = 0;
    const progTimer = setInterval(() => {
      current += Math.random() * 7 + 2;
      if (current >= 100) {
        current = 100;
        clearInterval(progTimer);
        setTimeout(() => {
          setExiting(true);
          setTimeout(onDone, 700);
        }, 600);
      }
      setPct(Math.round(current));
    }, 60);

    return () => {
      clearTimeout(nameTimer);
      clearInterval(progTimer);
    };
  }, [onDone]);

  const strokeDashoffset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        background: '#070d1c',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2.5rem',
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'scale(1.04)' : 'scale(1)',
        transition: 'opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1)',
      }}
    >

      {/* ── Circular profile avatar ── */}
      <div style={{ position: 'relative', width: '160px', height: '160px' }}>

        {/* SVG ring — rotated so it starts at top */}
        <svg
          width="160"
          height="160"
          viewBox="0 0 160 160"
          style={{
            position: 'absolute',
            top: 0, left: 0,
            transform: 'rotate(-90deg)',
          }}
        >
          {/* Track ring */}
          <circle
            cx="80" cy="80" r={RADIUS}
            fill="none"
            stroke="rgba(240,244,255,0.06)"
            strokeWidth="2.5"
          />
          {/* Progress ring */}
          <circle
            cx="80" cy="80" r={RADIUS}
            fill="none"
            stroke="#4f81d9"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 0.12s linear' }}
          />
        </svg>

        {/* Avatar disc */}
        <div
          style={{
            position: 'absolute',
            top: '12px', left: '12px',
            width: '136px', height: '136px',
            borderRadius: '50%',
            background: 'linear-gradient(145deg, #0d1630 0%, #131f3f 100%)',
            border: '1px solid rgba(79,129,217,0.15)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* AO Monogram */}
          <div
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '3.4rem',
              fontWeight: 400,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              opacity: pct > 15 ? 1 : 0,
              transform: pct > 15 ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.9)',
              transition: 'opacity 0.6s ease, transform 0.7s cubic-bezier(0.23,1,0.32,1)',
              userSelect: 'none',
            }}
          >
            <span style={{ color: '#4f81d9' }}>A</span>
            <span style={{ color: '#f0f4ff' }}>O</span>
          </div>

          {/* Subtle divider beneath initials */}
          <div
            style={{
              width: pct > 15 ? '32px' : '0px',
              height: '1px',
              marginTop: '8px',
              background: 'linear-gradient(90deg, transparent, rgba(79,129,217,0.5), transparent)',
              transition: 'width 0.5s cubic-bezier(0.23,1,0.32,1) 0.3s',
            }}
          />
        </div>

        {/* Rotating dots at 0%, 33%, 66% positions */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            animation: 'spinDots 3s linear infinite',
          }}
        >
          {[0, 120, 240].map((deg) => (
            <div
              key={deg}
              style={{
                position: 'absolute',
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: 'rgba(79,129,217,0.4)',
                top: `${80 - Math.cos((deg * Math.PI) / 180) * 80}px`,
                left: `${80 + Math.sin((deg * Math.PI) / 180) * 80}px`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Name & role ── */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.6rem',
          opacity: nameVisible ? 1 : 0,
          transform: nameVisible ? 'translateY(0)' : 'translateY(14px)',
          transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.23,1,0.32,1)',
        }}
      >
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
            fontWeight: 300,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: '#f0f4ff',
          }}
        >
          AKSHAT OJAS SHAH
        </div>
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontSize: '0.58rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(240,244,255,0.3)',
          }}
        >
          BBA Finance · Entrepreneur · Business Developer
        </div>
      </div>

      {/* ── Percentage counter ── */}
      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
          fontSize: '0.65rem',
          letterSpacing: '0.18em',
          color: 'rgba(79,129,217,0.6)',
          fontVariantNumeric: 'tabular-nums',
          marginTop: '-1rem',
        }}
      >
        {String(pct).padStart(3, '0')}%
      </div>

      {/* Keyframes for spinning dots */}
      <style>{`
        @keyframes spinDots {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
