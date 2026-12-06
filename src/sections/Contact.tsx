import CertificationBadges from '../components/CertificationBadges';

export default function Contact() {
  return (
    <section
      className="relative overflow-hidden text-center py-32 lg:py-40"
      style={{ background: 'var(--cream)' }}
      id="contact"
    >
      {/* Decorative circle */}
      <div
        className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(199,149,114,0.15), transparent 65%)',
        }}
      />

      <div className="reveal relative z-10 max-w-[760px] mx-auto px-9">
        <h2
          className="font-serif font-light m-0 mb-7"
          style={{
            fontVariationSettings: '"opsz" 144',
            fontSize: 'clamp(40px, 5.5vw, 78px)',
            lineHeight: 1.02,
            letterSpacing: '-0.025em',
          }}
        >
          Begin the work of{' '}
          <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
            coming home
          </em>{' '}
          to yourself.
        </h2>

        <p className="text-[19px] mx-auto mb-10 max-w-[560px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.55 }}>
          Schedule a consultation to talk about what brings you here and whether we'd be a good fit. There's no pressure — just a conversation.
        </p>

        {/* Availability Notice */}
        <div
          className="relative max-w-[580px] mx-auto mb-11 p-7 lg:px-9 lg:pb-8 rounded text-left"
          style={{
            background: 'var(--cream-2)',
            border: '1px solid var(--line)',
            boxShadow: 'var(--shadow)',
          }}
        >
          <div
            className="absolute top-0 left-0 bottom-0 w-[3px] rounded-l"
            style={{ background: 'var(--terra)' }}
          />
          <div className="flex items-center gap-3 mb-4">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0 animate-avail-pulse"
              style={{ background: 'var(--terra)' }}
            />
            <span
              className="text-[11px] tracking-[0.28em] uppercase font-medium"
              style={{ color: 'var(--terra-deep)' }}
            >
              Limited Availability
            </span>
          </div>
          <p className="text-[15px] mb-4" style={{ color: 'var(--ink-soft)', lineHeight: 1.6, margin: '0 0 18px' }}>
            I take on new clients thoughtfully and in small numbers, so I can offer each person the depth of care this work requires. To see whether I'm currently accepting new clients, please check my Psychology Today profile.
          </p>
          <a
            href="https://www.psychologytoday.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13.5px] tracking-wide transition-all duration-300 hover:gap-3"
            style={{
              color: 'var(--moss-deep)',
              borderBottom: '1px solid var(--moss-deep)',
              paddingBottom: '2px',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--terra-deep)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--terra-deep)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = 'var(--moss-deep)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--moss-deep)';
            }}
          >
            View Psychology Today Profile
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M10 7h7v7" />
            </svg>
          </a>
        </div>

        {/* Actions */}
        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="mailto:hello@mergementalhealth.com"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-[14.5px] tracking-wide transition-all duration-300"
            style={{
              background: 'var(--moss)',
              color: 'var(--cream)',
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget;
              t.style.background = 'var(--terra-deep)';
              t.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget;
              t.style.background = 'var(--moss)';
              t.style.transform = 'translateY(0)';
            }}
          >
            Schedule a Consultation &rarr;
          </a>
          <a
            href="#approach"
            className="inline-flex items-center gap-2.5 px-1 py-4 text-[14.5px] tracking-wide transition-colors duration-300"
            style={{
              color: 'var(--heading)',
              borderBottom: '1px solid var(--ink)',
              borderRadius: 0,
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget;
              t.style.color = 'var(--terra-deep)';
              t.style.borderColor = 'var(--terra-deep)';
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget;
              t.style.color = 'var(--heading)';
              t.style.borderColor = 'var(--ink)';
            }}
          >
            Learn More About the Approach
          </a>
        </div>

        <div className="mt-14">
          <CertificationBadges />
        </div>

        <p
          className="mt-12 mx-auto text-[13.5px] italic max-w-[560px]"
          style={{
            color: 'var(--ink-soft)',
            fontFamily: 'var(--italic)',
            lineHeight: 1.6,
          }}
        >
          Please note: the client portal is not to be used for emergency situations. If you or others are in immediate danger or experiencing a medical emergency, call 911.
        </p>
      </div>
    </section>
  );
}
