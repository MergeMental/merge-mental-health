const values = [
  { num: 'ii.', title: 'Trustworthiness', description: 'Trust takes time, especially after relational harm. My intention is a therapeutic relationship grounded in authenticity, consistency, and clear communication — so that safety and trust can naturally grow.' },
  { num: 'iii.', title: 'Choice', description: 'Tools, practices, and resources are always invitations — never expectations. You direct the pace of our work. Your right to say no, to pause, or to end therapy is always honored.' },
  { num: 'iv.', title: 'Collaboration', description: 'You are the expert on your own experiences. Therapy is not about my agenda — it is a co-created space where we decide together what feels most supportive and meaningful.' },
  { num: 'v.', title: 'Empowerment', description: 'Understanding how your mind, body, and nervous system respond to stress can be deeply healing in itself. We weave psychoeducation throughout, so you build internal resources you can carry beyond our sessions.' },
  { num: 'vi.', title: 'Anti-Oppression', description: "I'm committed to ongoing self-reflection around bias, power, and privilege — and to approaching each client with cultural humility and respect for their lived experiences." },
  { num: 'vii.', title: 'Co-Regulation', description: 'Polyvagal theory teaches us that nervous systems heal in connection, not in isolation. The steady, attuned presence of another regulated nervous system is itself the medicine — and a doorway to learning to regulate from within.' },
];

export default function Values() {
  return (
    <section className="relative py-24 lg:py-[140px]" style={{ background: 'var(--parchment)' }}>
      <div className="container-site">
        {/* Section Head */}
        <div className="reveal max-w-[760px] mb-16 lg:mb-20">
          <span className="section-num mb-4">&mdash; 06</span>
          <h2
            className="font-serif font-light m-0 mb-6"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
            }}
          >
            Values that shape{' '}
            <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
              the work.
            </em>
          </h2>
          <p className="text-[18px] leading-relaxed max-w-[620px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>
            Therapy is a relationship, and the foundations of that relationship matter. These are the principles I return to in every session.
          </p>
        </div>

        {/* Featured: Relationship */}
        <div
          className="reveal relative overflow-hidden rounded p-10 lg:p-14 mb-14 lg:mb-16"
          style={{
            background: 'linear-gradient(135deg, var(--moss-deep) 0%, var(--moss) 100%)',
            color: 'var(--cream)',
            boxShadow: 'var(--shadow)',
          }}
        >
          <div className="absolute -top-[100px] -right-[80px] w-[360px] h-[360px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(178,106,62,0.25), transparent 65%)' }} />
          <div className="absolute -bottom-[120px] -left-[60px] w-[320px] h-[320px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(199,178,146,0.12), transparent 65%)' }} />
          <div className="relative z-10">
            <span className="block text-[11px] tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--clay)' }}>
              &mdash; The Foundation
            </span>
            <h3
              className="font-serif font-light m-0 mb-9"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(56px, 8vw, 110px)',
                lineHeight: 0.95,
                letterSpacing: '-0.035em',
                color: 'var(--cream)',
              }}
            >
              Relationship<span style={{ fontFamily: 'var(--italic)', fontStyle: 'italic', color: 'var(--clay)' }}>.</span>
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-[1000px]">
              <p className="text-[16px] m-0" style={{ color: 'rgba(244,236,222,0.82)', lineHeight: 1.7 }}>
                Everything in this work rests on the therapeutic relationship. Before any modality, before any technique, the most powerful agent of healing is the steady, attuned presence of another human being who can stay with you in what you carry. Decades of research confirm what the body has always known —{' '}
                <em style={{ fontFamily: 'var(--italic)', fontStyle: 'italic', color: 'var(--clay)' }}>we heal in connection</em>.
              </p>
              <p className="text-[16px] m-0" style={{ color: 'rgba(244,236,222,0.82)', lineHeight: 1.7 }}>
                All parts of you are welcome here — your thoughts, emotions, protective patterns, and the parts that aren't sure they can trust this yet. Together we build something rare: a relationship paced by your{' '}
                <em style={{ fontFamily: 'var(--italic)', fontStyle: 'italic', color: 'var(--clay)' }}>window of tolerance</em>, where{' '}
                <em style={{ fontFamily: 'var(--italic)', fontStyle: 'italic', color: 'var(--clay)' }}>co-regulation</em>{' '}
                comes before content, and where your nervous system can slowly learn that safe connection is possible.
              </p>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px" style={{ background: 'rgba(30,26,20,0.1)', border: '1px solid rgba(30,26,20,0.1)' }}>
          {values.map((v, i) => (
            <div
              key={i}
              className="reveal p-10 lg:p-11 transition-colors duration-300"
              style={{
                background: 'var(--parchment)',
                transitionDelay: `${(i % 2) * 0.05}s`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'var(--cream-2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'var(--parchment)';
              }}
            >
              <h3
                className="font-serif font-normal mb-3.5 flex items-baseline gap-3.5"
                style={{
                  fontVariationSettings: '"opsz" 144',
                  fontSize: '26px',
                  letterSpacing: '-0.015em',
                  color: 'var(--heading)',
                }}
              >
                <span className="font-italic text-[16px]" style={{ color: 'var(--terra-deep)' }}>
                  {v.num}
                </span>
                {v.title}
              </h3>
              <p className="text-[15.5px] m-0" style={{ color: 'var(--ink-soft)', lineHeight: 1.65 }}>
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
