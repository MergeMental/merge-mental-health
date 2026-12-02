import { useState } from 'react';

interface Principle {
  num: string;
  word: string;
  accent: string;
  tag: string;
  description: string;
  hasBreak?: boolean;
}

const principles: Principle[] = [
  {
    num: 'i.',
    word: 'Somatic',
    accent: '.',
    tag: 'Body-Based Healing',
    description: 'Trauma is not only held in our thoughts — it lives in the tissues, breath, and patterns of the body. We work where the experience actually resides.',
  },
  {
    num: 'ii.',
    word: 'Mind',
    accent: ' + Body.',
    tag: 'Integrated Approach',
    description: 'Top-down meets bottom-up. Cognitive insight is honored alongside the somatic and felt — because healing requires both ways of knowing.',
  },
  {
    num: 'iii.',
    word: 'Nervous',
    accent: 'System.',
    tag: 'Polyvagal-Informed',
    description: 'Symptoms are messengers from a nervous system doing its best to protect you. We work to restore regulation, capacity, and a felt sense of safety.',
    hasBreak: true,
  },
  {
    num: 'iv.',
    word: 'Holistic',
    accent: '.',
    tag: 'The Whole Person',
    description: 'Mind, body, relationships, spirit, and environment are not separate. Therapy honors every layer of who you are and how you\'ve been shaped.',
  },
  {
    num: 'v.',
    word: '',
    accent: 'Embodied',
    suffix: '.',
    tag: 'Lived Healing',
    description: 'Real healing is not just understood — it is felt, integrated, and lived. The goal is coming home to your body and trusting it as a place to be.',
  } as Principle & { suffix: string },
];

export default function Principles() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="principles"
      className="relative overflow-hidden py-24 lg:py-32"
      style={{
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        background: 'linear-gradient(180deg, var(--cream) 0%, var(--cream-2) 100%)',
      }}
    >
      <div
        className="absolute -top-[40%] -right-[10%] w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(178,106,62,0.10), transparent 65%)',
        }}
      />

      <div className="container-site relative z-10">
        {/* Intro */}
        <div className="reveal max-w-[640px] mb-16 lg:mb-20">
          <div className="eyebrow mb-5">The Five Threads</div>
          <h2
            className="font-serif font-light m-0"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(32px, 4vw, 52px)',
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
            }}
          >
            The work, woven through{' '}
            <em className="font-italic" style={{ color: 'var(--terra-deep)', fontWeight: 400 }}>
              five threads.
            </em>
          </h2>
        </div>

        {/* Principle Rows */}
        {principles.map((p, i) => (
          <div
            key={i}
            className="reveal grid grid-cols-1 lg:grid-cols-[80px_1fr_1.3fr] gap-6 lg:gap-12 py-10 lg:py-11 items-center border-t group cursor-default transition-all duration-500"
            style={{
              borderColor: 'var(--line)',
              paddingLeft: hoveredIdx === i ? '12px' : '0px',
              transitionTimingFunction: 'cubic-bezier(.2,.7,.2,1)',
            }}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <div
              className="font-italic self-start pt-2.5"
              style={{ color: 'var(--terra-deep)', fontSize: '18px' }}
            >
              {p.num}
            </div>

            <h3
              className="font-serif font-light m-0 relative transition-colors duration-500"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(60px, 8.5vw, 132px)',
                lineHeight: 0.92,
                letterSpacing: '-0.04em',
                color: hoveredIdx === i ? 'var(--terra-deep)' : 'var(--heading)',
                transform: hoveredIdx === i ? 'translateX(8px)' : 'translateX(0)',
                transition: 'color 0.5s ease, transform 0.5s ease',
              }}
            >
              {p.hasBreak ? (
                <>
                  {p.word}
                  <br />
                  {p.accent}
                </>
              ) : i === 4 ? (
                <>
                  <span className="font-italic" style={{ color: 'var(--terra-deep)' }}>
                    {p.accent}
                  </span>
                  .
                </>
              ) : (
                <>
                  {p.word}
                  <span className="font-italic" style={{ color: 'var(--terra-deep)' }}>
                    {p.accent}
                  </span>
                </>
              )}
              <span
                className="absolute left-0 bottom-2 h-px bg-terra transition-all duration-600 origin-left"
                style={{
                  width: hoveredIdx === i ? '100%' : '0%',
                  transitionTimingFunction: 'cubic-bezier(.2,.7,.2,1)',
                }}
              />
            </h3>

            <div className="self-center pt-2">
              <span
                className="block mb-3.5 text-[11px] tracking-[0.3em] uppercase"
                style={{ color: 'var(--ink-soft)', fontFamily: 'var(--sans)' }}
              >
                {p.tag}
              </span>
              <p
                className="text-[16px] leading-relaxed m-0 max-w-[440px]"
                style={{ color: 'var(--ink-soft)' }}
              >
                {p.description}
              </p>
            </div>
          </div>
        ))}
        <div className="border-b" style={{ borderColor: 'var(--line)' }} />
      </div>
    </section>
  );
}
