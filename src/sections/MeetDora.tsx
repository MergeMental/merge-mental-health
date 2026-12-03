interface MeetDoraProps {
  showHeader?: boolean;
}

export default function MeetDora({ showHeader = true }: MeetDoraProps) {
  const credentials = [
    { num: '10+', label: 'Years of\nClinical Practice' },
    { num: '15+', label: 'Specialized\nCertifications' },
    { num: '2', label: 'States Licensed\nFL & NC' },
  ];

  return (
    <section
      className="relative py-24 lg:py-[140px]"
      style={{ background: 'var(--cream-2)' }}
      id="about"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'var(--line-soft)' }}
      />
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-14 lg:gap-20 items-start">
          {/* Portrait */}
          <div className="reveal mx-auto lg:mx-0 lg:sticky lg:top-32" style={{ transitionDelay: '0s' }}>
            {/* Layered frame for depth */}
            <div className="relative max-w-[400px]">
              {/* Outer shadow layer */}
              <div
                className="absolute -inset-3 rounded"
                style={{
                  background: 'linear-gradient(135deg, var(--clay) 0%, var(--sand) 50%, var(--moss) 100%)',
                  opacity: 0.25,
                  filter: 'blur(12px)',
                  zIndex: 0,
                }}
              />
              {/* Border frame */}
              <div
                className="relative rounded overflow-hidden"
                style={{
                  border: '1px solid var(--line)',
                  boxShadow: '0 25px 50px -20px rgba(27,50,32,0.35), 0 8px 20px -10px rgba(30,26,20,0.2)',
                  zIndex: 1,
                }}
              >
                {/* Warm gradient overlay for cohesion */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(180deg, rgba(244,236,222,0.06) 0%, rgba(178,106,62,0.06) 100%)',
                    mixBlendMode: 'overlay',
                    zIndex: 2,
                  }}
                />
                <img
                  src={`${import.meta.env.BASE_URL}portrait.jpg`}
                  alt="Dora Damico, LCSW"
                  className="w-full h-auto block relative"
                  style={{ objectFit: 'cover', zIndex: 1 }}
                  loading="eager"
                />
              </div>
            </div>
            <p
              className="text-center lg:text-left mt-5 text-[11px] tracking-[0.22em] uppercase"
              style={{ color: 'var(--ink-soft)', fontFamily: 'var(--sans)' }}
            >
              Dora Damico, LCSW
            </p>
          </div>

          {/* Content */}
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            {showHeader && (
              <>
            <span className="section-num mb-4">&mdash; 02</span>
            <h2
              className="font-serif font-light mb-8"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(36px, 4.5vw, 64px)',
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
              }}
            >
              Meet{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)', fontWeight: 400 }}>
                Dora.
              </em>
            </h2>
              </>
            )}

            <p className="text-[17px] mb-4" style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              I'm Dora Damico — an integrative, holistic, trauma-informed Licensed Clinical Social Worker, yoga teacher, educator, and supervisor. I believe healing happens through{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>
                safety, curiosity, and connection
              </em>
              . My work is grounded in a{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>
                person-in-environment
              </em>{' '}
              perspective and informed by a background in women's studies, mindfulness practices, and relational healing.
            </p>
            <p className="text-[17px] mb-4" style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              I support adults healing from complex developmental trauma,{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>relational wounds</em>
              , anxiety, codependency, and the effects of growing up in emotionally chaotic or alcohol-affected families. My approach is grounded in the{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>neurobiology of trauma</em>
              {' '}— the understanding that early experiences can leave us stuck in survival responses that once kept us safe but no longer serve us.
            </p>
            <p className="text-[17px] mb-4" style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              Together, we work to understand patterns, regulate the nervous system, strengthen self-trust, and build a more compassionate relationship with yourself. The pace is gentle, collaborative, and held with safety in mind — we often begin by building stability and regulation skills before moving into deeper processing when it feels supportive to do so.
            </p>
            <p className="text-[17px] mb-0" style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              This work is also{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>personal</em>
              {' '}for me. My own lived experience walking this terrain has shaped both my approach and my reverence for the process — and it fuels a deep love of learning. I'm continually deepening my training in trauma research, somatic practice, and contemplative traditions so the care I offer keeps evolving alongside the field.
            </p>

            {/* Credentials Strip */}
            <div
              className="mt-10 grid grid-cols-3 gap-6 pt-8 border-t"
              style={{ borderColor: 'var(--line)' }}
            >
              {credentials.map((c, i) => (
                <div key={i}>
                  <span
                    className="font-serif font-light block"
                    style={{
                      fontSize: '38px',
                      lineHeight: 1,
                      color: 'var(--moss)',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {c.num}
                  </span>
                  <span
                    className="block mt-2 text-xs tracking-[0.18em] uppercase leading-snug"
                    style={{ color: 'var(--ink-soft)' }}
                  >
                    {c.label.split('\n').map((line, j) => (
                      <span key={j}>
                        {line}
                        {j < c.label.split('\n').length - 1 && <br />}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
