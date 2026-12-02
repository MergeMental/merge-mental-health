import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const modalities = [
    'Somatic Therapy',
    'Nervous System',
    'EMDR',
    'IFS / Parts Work',
    'SSP / Polyvagal',
    'Mindfulness',
  ];

  return (
    <section className="relative overflow-hidden pt-24 pb-28 lg:pt-[120px] lg:pb-[140px]">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-16 lg:gap-20 items-center">
          {/* Left */}
          <div
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <div className="eyebrow mb-7">Integrative &middot; Somatic &middot; Holistic &middot; Trauma-Informed</div>

            <h1
              className="font-serif font-light m-0 mb-8 tracking-tight"
              style={{
                fontVariationSettings: '"opsz" 144, "SOFT" 50',
                fontSize: 'clamp(46px, 6.4vw, 92px)',
                lineHeight: 0.98,
                letterSpacing: '-0.025em',
                color: 'var(--heading)',
              }}
            >
              Healing the mind, body, and{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                nervous system
              </em>
              .
            </h1>

            <p
              className="text-[19px] leading-relaxed mb-10 max-w-[480px]"
              style={{ color: 'var(--ink-soft)' }}
            >
              A holistic, body-based therapy practice where healing is{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                embodied
              </em>{' '}
              — integrating somatic work, nervous system regulation, and mind-body practices to help you come home to yourself.
            </p>

            <div className="flex gap-4 flex-wrap mb-16">
              <a
                href="#contact"
                className="btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'var(--moss)',
                  color: 'var(--cream)',
                  padding: '16px 28px',
                  borderRadius: '999px',
                  fontSize: '14.5px',
                  letterSpacing: '0.04em',
                  transition: 'background 0.3s, transform 0.3s',
                }}
                onMouseEnter={(e) => {
                  const t = e.currentTarget;
                  t.style.background = 'var(--terra-deep)';
                  t.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  const t = e.currentTarget;
                  t.style.background = 'var(--moss)';
                  t.style.transform = 'translateY(0)';
                }}
              >
                Schedule a Consultation &rarr;
              </a>
              <a
                href="#approach"
                className="btn-ghost group"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: 'var(--heading)',
                  padding: '16px 4px',
                  fontSize: '14.5px',
                  letterSpacing: '0.04em',
                  borderBottom: '1px solid var(--ink)',
                  borderRadius: 0,
                  transition: 'color 0.3s, border-color 0.3s',
                }}
                onMouseEnter={(e) => {
                  const t = e.currentTarget;
                  t.style.color = 'var(--terra-deep)';
                  t.style.borderColor = 'var(--terra-deep)';
                }}
                onMouseLeave={(e) => {
                  const t = e.currentTarget;
                  t.style.color = 'var(--heading)';
                  t.style.borderColor = 'var(--ink)';
                }}
              >
                Explore the Approach
              </a>
            </div>

            {/* Modalities */}
            <div
              className="flex gap-7 flex-wrap"
              style={{ color: 'var(--ink-soft)', fontSize: '13px', letterSpacing: '0.06em', textTransform: 'uppercase' }}
            >
              {modalities.map((m) => (
                <span key={m} className="flex items-center gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: 'var(--terra)' }}
                  />
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Right - Hero Art */}
          <div
            className={`relative aspect-[1/1.05] max-w-[520px] ml-auto mr-auto lg:mr-0 lg:ml-auto transition-all duration-1000 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <svg viewBox="0 0 520 540" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <defs>
                <radialGradient id="g1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#C99572" />
                  <stop offset="100%" stopColor="#8C4E2A" />
                </radialGradient>
                <radialGradient id="g2" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3F5043" />
                  <stop offset="100%" stopColor="#1F2820" />
                </radialGradient>
                <radialGradient id="g3" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D9A89A" />
                  <stop offset="100%" stopColor="#B26A3E" />
                </radialGradient>
                <filter id="blur">
                  <feGaussianBlur stdDeviation="6" />
                </filter>
              </defs>

              <circle cx="160" cy="180" r="120" fill="url(#g2)" opacity="0.45" />
              <circle cx="360" cy="180" r="120" fill="url(#g1)" opacity="0.45" />
              <circle cx="260" cy="340" r="130" fill="url(#g3)" opacity="0.55" />

              <g fill="none" stroke="#1E1A14" strokeWidth="0.6" opacity="0.35">
                <circle cx="260" cy="270" r="60" />
                <circle cx="260" cy="270" r="110" />
                <circle cx="260" cy="270" r="170" />
                <circle cx="260" cy="270" r="230" />
              </g>

              <g transform="translate(260,260)">
                <path
                  d="M0,30 C-30,-10 -70,-10 -70,20 C-70,55 -30,70 0,95 C30,70 70,55 70,20 C70,-10 30,-10 0,30 Z"
                  fill="#F4ECDE"
                  opacity="0.95"
                />
                <path
                  d="M0,30 C-30,-10 -70,-10 -70,20 C-70,55 -30,70 0,95 C30,70 70,55 70,20 C70,-10 30,-10 0,30 Z"
                  fill="none"
                  stroke="#1F2820"
                  strokeWidth="0.8"
                  opacity="0.4"
                />
                <circle cx="0" cy="35" r="4" fill="#B26A3E" />
              </g>

              <text x="120" y="135" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="20" fill="#F4ECDE">
                mind
              </text>
              <text x="360" y="135" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="20" fill="#F4ECDE">
                body
              </text>
              <text x="225" y="455" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="20" fill="#F4ECDE">
                self
              </text>
            </svg>

            {/* Floating Tags */}
            <div
              className="absolute top-[8%] -left-[8%] animate-drift"
              style={{
                background: 'var(--cream)',
                border: '1px solid var(--line)',
                padding: '12px 18px',
                borderRadius: '999px',
                fontFamily: 'var(--italic)',
                fontStyle: 'italic',
                fontSize: '15px',
                color: 'var(--moss-deep)',
                boxShadow: 'var(--shadow)',
              }}
            >
              safety
            </div>
            <div
              className="absolute bottom-[22%] -right-[6%] animate-drift-reverse"
              style={{
                background: 'var(--cream)',
                border: '1px solid var(--line)',
                padding: '12px 18px',
                borderRadius: '999px',
                fontFamily: 'var(--italic)',
                fontStyle: 'italic',
                fontSize: '15px',
                color: 'var(--moss-deep)',
                boxShadow: 'var(--shadow)',
              }}
            >
              somatic
            </div>
            <div
              className="absolute -bottom-[2%] left-[12%] animate-drift-slow"
              style={{
                background: 'var(--cream)',
                border: '1px solid var(--line)',
                padding: '12px 18px',
                borderRadius: '999px',
                fontFamily: 'var(--italic)',
                fontStyle: 'italic',
                fontSize: '15px',
                color: 'var(--moss-deep)',
                boxShadow: 'var(--shadow)',
              }}
            >
              regulation
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
