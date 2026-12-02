export default function QuoteBand() {
  return (
    <section
      className="relative overflow-hidden py-24 lg:py-28"
      style={{ background: 'var(--moss-deep)', color: 'var(--cream)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 30%, rgba(178,106,62,0.18), transparent 40%), radial-gradient(circle at 85% 70%, rgba(199,178,146,0.12), transparent 45%)',
        }}
      />
      <div className="container-site text-center relative z-10">
        <blockquote
          className="reveal font-serif font-light italic mx-auto max-w-[900px]"
          style={{
            fontVariationSettings: '"opsz" 144',
            fontSize: 'clamp(34px, 4.5vw, 60px)',
            lineHeight: 1.15,
            letterSpacing: '-0.015em',
            color: 'var(--cream)',
          }}
        >
          &ldquo;Knowing yourself is the{' '}
          <span className="font-italic" style={{ color: 'var(--clay)' }}>
            beginning
          </span>{' '}
          of all wisdom.&rdquo;
        </blockquote>
        <cite
          className="reveal block mt-9 not-italic text-xs tracking-[0.28em] uppercase"
          style={{ color: 'var(--sand)', transitionDelay: '0.15s' }}
        >
          &mdash; Aristotle
        </cite>
      </div>
    </section>
  );
}
