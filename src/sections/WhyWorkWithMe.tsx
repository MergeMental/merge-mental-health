const reasons = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'Experienced',
    description: 'Over a decade supporting adults in healing from childhood and developmental trauma. I help clients understand how early experiences shape patterns, beliefs, and nervous system responses — and how to move toward lasting change.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: 'Trauma-Informed',
    description: 'Our work unfolds in three phases: first, creating safety and stability through grounding and regulation; then, gently processing unresolved experiences; and finally, reconnecting with the life and relationships you want.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
        <path d="M15 19.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
        <path d="M9 11.5v8M15 4.5v8" />
      </svg>
    ),
    title: 'Evidence-Based',
    description: 'I integrate top-down (cognitive) and bottom-up (somatic) approaches grounded in the neurobiology of trauma — because trauma lives in both the mind and the body. Trauma is not the event itself; it is the lasting impact it left within the brain and body, and healing requires meeting both.',
  },
];

export default function WhyWorkWithMe() {
  return (
    <section
      className="relative overflow-hidden py-24 lg:py-[140px]"
      style={{
        background: 'var(--moss-deep)',
        color: 'var(--cream)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 10% 20%, rgba(199,178,146,0.1), transparent 35%), radial-gradient(circle at 90% 80%, rgba(178,106,62,0.18), transparent 40%)',
        }}
      />
      <div className="container-site relative z-10">
        <div className="reveal max-w-[760px] mb-16 lg:mb-20">
          <span className="section-num mb-4" style={{ color: 'var(--clay)' }}>
            &mdash; 04
          </span>
          <h2
            className="font-serif font-light m-0 mb-6"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
              color: 'var(--cream)',
            }}
          >
            Why work{' '}
            <em className="font-italic font-normal" style={{ color: 'var(--clay)' }}>
              with me.
            </em>
          </h2>
          <p
            className="text-[18px] leading-relaxed max-w-[620px]"
            style={{ color: 'rgba(244,236,222,0.75)', lineHeight: 1.6 }}
          >
            Three things shape the work we do together: experience, a trauma-informed framework, and an integrative, evidence-based foundation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="reveal p-9 lg:p-11 rounded border transition-all duration-400 hover:-translate-y-1"
              style={{
                borderColor: 'rgba(244,236,222,0.18)',
                background: 'transparent',
                transitionDelay: `${i * 0.1}s`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(244,236,222,0.04)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              <div
                className="w-14 h-14 rounded-full grid place-items-center mb-7"
                style={{ background: 'var(--terra-deep)', color: 'var(--cream)' }}
              >
                {r.icon}
              </div>
              <h3
                className="font-serif font-normal mb-4"
                style={{
                  fontVariationSettings: '"opsz" 144',
                  fontSize: '26px',
                  letterSpacing: '-0.015em',
                }}
              >
                {r.title}
              </h3>
              <p className="text-[15px] m-0" style={{ color: 'rgba(244,236,222,0.78)', lineHeight: 1.65 }}>
                {r.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
