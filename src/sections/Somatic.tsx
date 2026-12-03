const tags = ['Grounding', 'Breathwork', 'Co-regulation', 'Vagal Tone', 'Interoception', 'Movement'];

export default function Somatic() {
  return (
    <section className="py-24 lg:py-[140px]">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Art */}
          <div className="reveal aspect-square relative" aria-hidden="true">
            <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <defs>
                <radialGradient id="sg1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#C99572" />
                  <stop offset="100%" stopColor="#8C4E2A" stopOpacity="0.4" />
                </radialGradient>
              </defs>
              <g fill="none" stroke="#2F3A2C" strokeWidth="0.6">
                <circle cx="250" cy="250" r="40" opacity="0.9" />
                <circle cx="250" cy="250" r="80" opacity="0.7" />
                <circle cx="250" cy="250" r="120" opacity="0.55" />
                <circle cx="250" cy="250" r="160" opacity="0.4" />
                <circle cx="250" cy="250" r="200" opacity="0.3" />
                <circle cx="250" cy="250" r="240" opacity="0.2" />
              </g>
              <circle cx="250" cy="250" r="40" fill="url(#sg1)" opacity="0.9" />
              <circle cx="250" cy="250" r="6" fill="#1E1A14" />
              <text x="250" y="44" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="16" fill="#3A3127" textAnchor="middle">
                inhale
              </text>
              <text x="250" y="475" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="16" fill="#3A3127" textAnchor="middle">
                exhale
              </text>
            </svg>
          </div>

          {/* Content */}
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <span className="section-num mb-4">&mdash; 05</span>
            <h2
              className="font-serif font-light mb-7"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(36px, 4.5vw, 64px)',
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
              }}
            >
              Somatic, body-based,{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                embodied.
              </em>
            </h2>
            <p className="text-[17px] mb-4" style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              When we experience overwhelming events, the body can become conditioned to patterns of tension, hypervigilance, or shutdown long after the experience has passed. Somatic therapy works{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>with</em>{' '}
              the body rather than around it — because the nervous system is where trauma actually lives.
            </p>
            <p className="text-[17px] mb-0" style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              Through grounding, breathwork, mindful awareness, and{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>co-regulation</em>
              , we support the release of stored stress while helping you feel more present, connected, and regulated. The body is not the obstacle — it is the doorway.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2.5 mt-9">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-[13px] tracking-wide"
                  style={{
                    border: '1px solid var(--line)',
                    color: 'var(--moss)',
                    background: 'var(--cream-2)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
