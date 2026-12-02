const resources = [
  { name: '988 Suicide & Crisis Lifeline', info: 'Text or call 988' },
  { name: 'Crisis Text Line', info: 'Text TALK to 741741' },
  { name: 'SPARCC \u00b7 Safe Place & Rape Crisis Center', info: '941-365-1976 \u00b7 sparcc.net' },
  { name: 'National Domestic Violence Hotline', info: '1-800-799-7233 \u00b7 thehotline.org' },
  { name: 'American Foundation for Suicide Prevention', info: 'afsp.org' },
  { name: 'Suicide Loss Survivors \u00b7 Alliance of Hope', info: 'allianceofhope.org' },
  { name: 'Speaking of Suicide \u00b7 Resources', info: 'speakingofsuicide.com/resources' },
  { name: 'Warmlines \u00b7 Non-emergency support', info: 'warmline.org' },
];

export default function CrisisResources() {
  return (
    <section
      className="py-24 lg:py-28"
      id="resources"
      style={{
        background: 'var(--moss-deep)',
        color: 'var(--cream)',
      }}
    >
      <div className="container-site">
        {/* Section Head */}
        <div className="reveal max-w-[760px] mb-12 lg:mb-14">
          <span className="section-num mb-4" style={{ color: 'var(--clay)' }}>
            &mdash; 10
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
            If you need{' '}
            <em className="font-italic font-normal" style={{ color: 'var(--clay)' }}>
              immediate support.
            </em>
          </h2>
          <p className="text-[18px] leading-relaxed max-w-[620px]" style={{ color: 'rgba(244,236,222,0.75)', lineHeight: 1.6 }}>
            MMH offers outpatient mental health services and does not provide crisis services. If you are in crisis or need emergency support, please reach out to the resources below or go to your nearest mental health receiving facility.
          </p>
        </div>

        {/* Alert */}
        <div
          className="reveal rounded p-7 mb-10"
          style={{
            border: '1px solid rgba(244,236,222,0.18)',
            borderLeft: '3px solid var(--terra)',
            background: 'rgba(31,40,32,0.6)',
          }}
        >
          <p className="text-[15.5px] m-0" style={{ color: 'rgba(244,236,222,0.85)', lineHeight: 1.7 }}>
            <strong style={{ color: 'var(--clay)', fontWeight: 600 }}>In an emergency,</strong> call 911 or go to your nearest mental health receiving facility. You are not alone, and help is available.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
          {resources.map((r, i) => (
            <div
              key={i}
              className="reveal flex justify-between items-baseline gap-6 py-5 border-b"
              style={{ borderColor: 'rgba(244,236,222,0.12)' }}
            >
              <span
                className="font-serif font-normal text-[17px]"
                style={{ color: 'var(--cream)', letterSpacing: '-0.005em' }}
              >
                {r.name}
              </span>
              <span
                className="text-[13.5px] tracking-wide flex-shrink-0 text-right"
                style={{ color: 'var(--clay)' }}
              >
                {r.info}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
