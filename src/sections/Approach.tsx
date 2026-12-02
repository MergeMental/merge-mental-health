const methods = [
  {
    num: 'i.',
    title: 'Somatic Trauma Therapy',
    description: 'A body-centered approach that recognizes trauma is not only held in our thoughts but also within the nervous system. Through grounding, breath, mindfulness, and gentle awareness of physical sensations, we help the body release stored stress and return to a felt sense of safety.',
  },
  {
    num: 'ii.',
    title: 'EMDR & Flash Technique',
    description: 'Eye Movement Desensitization & Reprocessing helps the brain process unresolved memories that remain stuck in the nervous system — so they can be held in the past, rather than relived in the present. The Flash Technique offers a gentler, more accessible entry point for sensitive material.',
  },
  {
    num: 'iii.',
    title: 'Parts Work · IFS & TIST',
    description: 'We all have inner parts — an inner critic, a people-pleaser, a younger wounded self carrying fear or shame. Parts work approaches these with curiosity and compassion rather than trying to "fix" them, reducing internal conflict and strengthening self-compassion.',
  },
  {
    num: 'iv.',
    title: 'Polyvagal-Informed Care, Co-Regulation & SSP',
    description: 'Polyvagal theory teaches us that nervous systems heal in connection. Through attuned co-regulation — and tools like the Safe and Sound Protocol, developed by Dr. Stephen Porges — we help your nervous system find its way back to safety, social engagement, and rest.',
  },
  {
    num: 'v.',
    title: 'Mindfulness, Breathwork & Self-Compassion',
    description: 'Foundational practices for nervous system regulation, emotional resilience, and reconnecting with the present moment — woven into every session as supportive resources, not prescriptions.',
  },
];

interface ApproachProps {
  showHeader?: boolean;
}

export default function Approach({ showHeader = true }: ApproachProps) {
  return (
    <section className="py-24 lg:py-[140px]" id="approach">
      <div className="container-site">
        {/* Section Head */}
        {showHeader && (
        <div className="reveal max-w-[760px] mb-14 lg:mb-16">
          <span className="section-num mb-4">&mdash; 03</span>
          <h2
            className="font-serif font-light m-0 mb-6"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
            }}
          >
            An integrative{' '}
            <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
              approach.
            </em>
          </h2>
          <p
            className="text-[18px] leading-relaxed max-w-[620px]"
            style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}
          >
            Healing is not linear. Therapy with me is collaborative and tailored to your unique nervous system — integrating evidence-based modalities that support healing on multiple levels.
          </p>
        </div>
        )}

        {/* Method List */}
        <div className="border-t" style={{ borderColor: 'var(--line)' }}>
          {methods.map((m, i) => (
            <div
              key={i}
              className="reveal grid grid-cols-1 lg:grid-cols-[80px_1fr_1.5fr] gap-4 lg:gap-12 py-8 lg:py-10 border-b items-start transition-all duration-400"
              style={{
                borderColor: 'var(--line)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = 'rgba(231,219,196,0.3)';
                el.style.paddingLeft = '16px';
                el.style.paddingRight = '16px';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = 'transparent';
                el.style.paddingLeft = '0px';
                el.style.paddingRight = '0px';
              }}
            >
              <div className="font-italic pt-1" style={{ color: 'var(--terra-deep)', fontSize: '18px' }}>
                {m.num}
              </div>
              <h3
                className="font-serif font-normal m-0"
                style={{
                  fontVariationSettings: '"opsz" 144',
                  fontSize: '28px',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: 'var(--heading)',
                }}
              >
                {m.title}
              </h3>
              <p className="text-[15.5px] m-0" style={{ color: 'var(--ink-soft)', lineHeight: 1.65 }}>
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
