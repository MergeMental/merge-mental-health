export default function Welcome() {
  return (
    <section className="py-20 lg:py-[140px] lg:pb-20" id="welcome">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
          <div className="reveal">
            <p
              className="font-serif font-light italic m-0"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: '22px',
                lineHeight: 1.45,
                color: 'var(--moss)',
              }}
            >
              Welcome to MMH — an embodied, holistic space where mind, body, and nervous system are met as one.
            </p>
          </div>
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <p className="text-[17px] leading-relaxed mb-5" style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              Whether you are beginning therapy for the first time or returning to deeper healing work, this practice is rooted in{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>embodied</em>,{' '}
              <em className="font-italic" style={{ color: 'var(--terra-deep)' }}>somatic</em>{' '}
              healing — meeting you in the body as well as the mind, and trusting that the nervous system holds the wisdom we need.
            </p>
            <p className="text-[17px] leading-relaxed m-0" style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
              Therapy here is collaborative, strengths-based, and tailored to your unique story. The work integrates somatic, cognitive, and relational approaches — meeting your nervous system where it is, and helping it learn that safety is possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
