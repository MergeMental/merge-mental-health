export default function PoemQuote() {
  return (
    <section
      className="relative overflow-hidden py-28 lg:py-32"
      style={{
        background: 'linear-gradient(180deg, var(--moss-deep) 0%, var(--moss) 100%)',
        color: 'var(--cream)',
      }}
    >
      <div
        className="absolute -top-[150px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(194,106,58,0.18), transparent 55%)',
        }}
      />
      <div className="container-site relative z-10">
        <div className="reveal max-w-[760px] mx-auto text-center">
          {/* Ornament */}
          <div className="flex justify-center mb-10 opacity-75" style={{ color: 'var(--clay)' }}>
            <svg viewBox="0 0 80 30" width="80" height="30">
              <line x1="0" y1="15" x2="28" y2="15" stroke="currentColor" strokeWidth="1" />
              <circle cx="40" cy="15" r="3.5" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="40" cy="15" r="1" fill="currentColor" />
              <line x1="52" y1="15" x2="80" y2="15" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <blockquote
            className="font-serif font-light m-0 not-italic"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(26px, 3.6vw, 44px)',
              lineHeight: 1.35,
              letterSpacing: '-0.015em',
              color: 'var(--cream)',
            }}
          >
            <span className="block">And the day came</span>
            <span className="block">
              when the risk to remain tight in a{' '}
              <em className="font-italic" style={{ color: 'var(--clay)', fontWeight: 400 }}>
                bud
              </em>
            </span>
            <span className="block">was more painful</span>
            <span className="block">
              than the risk it took to{' '}
              <em className="font-italic" style={{ color: 'var(--clay)', fontWeight: 400 }}>
                blossom.
              </em>
            </span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
