const areas = [
  {
    num: 'i.',
    title: 'Grief & Loss',
    description: 'The death of someone we love, the end of a relationship, estrangement, the loss of who we were, or the loss of who we hoped someone would be. Grief moves through the body in many shapes — not a problem to be solved, but an experience to be moved through with care.',
  },
  {
    num: 'ii.',
    title: 'Life Transitions',
    description: 'Career shifts, relationship beginnings and endings, becoming a parent, leaving home, midlife reckonings, identity changes. Transitions stir the nervous system and bring older patterns to the surface — together we navigate the unsteadiness with grounding and clarity.',
  },
  {
    num: 'iii.',
    title: 'Parenting Support',
    description: 'For parents doing their own healing work while raising children — breaking intergenerational patterns, parenting through your own activation, repairing ruptures, and offering your child the regulated nervous system you may not have received yourself.',
  },
];

export default function AlsoSupporting() {
  return (
    <section
      className="relative overflow-hidden py-24 lg:py-28"
      style={{ background: 'var(--cream-2)', borderTop: '1px solid var(--line-soft)' }}
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-[60px]"
        style={{ background: 'var(--line)' }}
      />
      <div className="container-site relative z-10">
        {/* Head */}
        <div className="reveal text-center mb-16 lg:mb-[70px] max-w-[700px] mx-auto">
          <span
            className="inline-block text-[11px] tracking-[0.3em] uppercase mb-5"
            style={{ color: 'var(--terra-deep)' }}
          >
            &mdash; Also Supporting Clients Through
          </span>
          <h2
            className="font-serif font-light m-0"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(28px, 3.6vw, 44px)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'var(--heading)',
            }}
          >
            Other thresholds where this{' '}
            <em className="font-italic" style={{ color: 'var(--terra-deep)', fontWeight: 400 }}>
              work helps.
            </em>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 max-w-[1140px] mx-auto">
          {areas.map((area, i) => (
            <div
              key={i}
              className="reveal relative pt-9 border-t transition-all duration-400 hover:-translate-y-1 cursor-default"
              style={{
                borderColor: 'var(--line)',
                transitionDelay: `${i * 0.08}s`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--terra)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--line)';
              }}
            >
              <div className="font-italic mb-4 text-[16px]" style={{ color: 'var(--terra-deep)' }}>
                {area.num}
              </div>
              <h3
                className="font-serif font-normal mb-4"
                style={{
                  fontVariationSettings: '"opsz" 144',
                  fontSize: '26px',
                  lineHeight: 1.15,
                  letterSpacing: '-0.015em',
                  color: 'var(--heading)',
                }}
              >
                {area.title}
              </h3>
              <p className="text-[15px] leading-relaxed m-0" style={{ color: 'var(--ink-soft)' }}>
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
