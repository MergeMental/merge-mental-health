export default function SoftQuote() {
  return (
    <section
      className="relative overflow-hidden py-28 lg:py-32 border-t border-b"
      style={{
        background: 'var(--cream)',
        borderColor: 'var(--line)',
      }}
    >
      {/* Decorative quote mark */}
      <div
        className="absolute pointer-events-none select-none"
        style={{
          top: '20px',
          left: '6%',
          fontFamily: 'var(--serif)',
          fontStyle: 'italic',
          fontSize: '280px',
          lineHeight: 1,
          color: 'var(--terra)',
          opacity: 0.12,
        }}
      >
        &ldquo;
      </div>

      {/* Decorative circle */}
      <div
        className="absolute -bottom-[200px] -right-[120px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(47,58,44,0.08), transparent 65%)',
        }}
      />

      <div className="container-site relative z-10">
        <div className="reveal max-w-[980px] mx-auto text-center">
          <span
            className="inline-flex items-center gap-3.5 text-[11px] tracking-[0.3em] uppercase mb-9"
            style={{ color: 'var(--terra-deep)' }}
          >
            <span className="w-7 h-px" style={{ background: 'var(--terra)' }} />
            A Reflection
            <span className="w-7 h-px" style={{ background: 'var(--terra)' }} />
          </span>

          <blockquote
            className="font-serif font-light m-auto"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(30px, 4.4vw, 58px)',
              lineHeight: 1.18,
              letterSpacing: '-0.02em',
              color: 'var(--heading)',
              maxWidth: '900px',
            }}
          >
            Healing is not about becoming someone{' '}
            <span className="font-italic" style={{ color: 'var(--terra-deep)', fontWeight: 400 }}>
              new.
            </span>{' '}
            It is about reconnecting with the{' '}
            <span className="font-italic" style={{ color: 'var(--terra-deep)', fontWeight: 400 }}>
              parts of yourself
            </span>{' '}
            that learned to survive.
          </blockquote>
        </div>
      </div>
    </section>
  );
}
