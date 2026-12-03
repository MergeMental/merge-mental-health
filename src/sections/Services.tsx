const clientServices = [
  { title: 'Individual Therapy', description: 'One-on-one trauma-informed therapy integrating EMDR, parts work, somatic practices, and nervous system regulation. In-person and virtual sessions available.' },
  { title: 'Mind-Body Therapy', description: 'An integrative mind-body practice weaving somatic awareness, breathwork, mindfulness, and gentle movement to help you reconnect with your body, soften protective patterns, and support lasting regulation and healing.' },
  { title: 'Safe & Sound Protocol', description: 'A gentle, listening-based intervention developed from Polyvagal Theory to support nervous system regulation, social engagement, co-regulation, and a greater sense of internal safety.', link: 'https://www.whatisthessp.com/' },
  { title: 'Couples Counseling', description: 'Relational therapy that brings trauma-informed and attachment-based approaches to working through ruptures, communication patterns, and reconnection.' },
  { title: 'Group Therapy', description: 'Small-group experiences that combine education, somatic practice, and co-regulated community — particularly powerful for relational healing.' },
  { title: 'Therapeutic Yoga', description: 'Trauma-sensitive yoga that integrates breath, movement, and nervous system awareness as an embodied complement to talk therapy.' },
];

const therapistServices = [
  { title: 'Clinical Supervision', description: 'Qualified Supervisor (State of Florida) supporting registered clinical social work interns and pre-licensed clinicians toward licensure — through a trauma-informed, somatic, relational lens. We work together on case conceptualization, nervous system attunement, the therapist\'s own embodiment, and the relational dynamics of the therapy room.' },
  { title: 'Clinical Consultation', description: 'For licensed clinicians seeking case consultation, support around complex trauma presentations, somatic skill-building, or integrating modalities like EMDR, IFS/parts work, and Polyvagal-informed care into their practice.' },
];

const otherServices = [
  { title: 'Workshops', description: 'Trauma-informed workshops on nervous system regulation, somatic practice, parts work, and embodied healing — for general audiences and professional groups.' },
  { title: 'Continuing Education', description: 'CE-eligible trainings for licensed mental health professionals seeking to deepen their work with complex trauma, polyvagal theory, and somatic modalities.' },
  { title: 'Speaking & Trainings', description: 'Custom trainings for organizations, treatment centers, and professional communities seeking trauma-informed education or culture-building.' },
];

interface ServicesProps {
  showHeader?: boolean;
}

export default function Services({ showHeader = true }: ServicesProps) {
  return (
    <section className="py-24 lg:py-[140px]" id="services">
      <div className="container-site">
        {/* Section Head */}
        {showHeader && (
        <div className="reveal max-w-[760px] mb-14 lg:mb-16">
          <span className="section-num mb-4">&mdash; 07</span>
          <h2
            className="font-serif font-light m-0 mb-6"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
            }}
          >
            Ways to{' '}
            <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
              work together.
            </em>
          </h2>
          <p className="text-[18px] leading-relaxed max-w-[620px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>
            Individual therapy is the heart of the practice, with additional offerings for couples and groups. I also support fellow clinicians through supervision and consultation, and the wider community through education and workshops.
          </p>
        </div>
        )}

        {/* For Clients */}
        <div className="reveal mb-16 lg:mb-20">
          <div className="flex justify-between items-baseline gap-8 flex-wrap pb-6 mb-9 border-b" style={{ borderColor: 'var(--line)' }}>
            <span className="font-italic text-[18px]" style={{ color: 'var(--terra-deep)' }}>
              &mdash; For Clients
            </span>
            <h3
              className="font-serif font-normal m-0 text-right lg:text-right"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(24px, 2.8vw, 32px)',
                lineHeight: 1.1,
                letterSpacing: '-0.015em',
                color: 'var(--heading)',
              }}
            >
              Therapeutic work for healing.
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientServices.map((s, i) => (
              <ServiceCard key={i} service={s} accent={false} />
            ))}
          </div>
        </div>

        {/* For Therapists */}
        <div className="reveal mb-16 lg:mb-20">
          <div className="flex justify-between items-baseline gap-8 flex-wrap pb-6 mb-9 border-b" style={{ borderColor: 'var(--line)' }}>
            <span className="font-italic text-[18px] shrink-0" style={{ color: 'var(--terra-deep)' }}>
              &mdash; For Therapists & Clinicians
            </span>
            <h3
              className="font-serif font-normal m-0 lg:text-right"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(24px, 2.8vw, 32px)',
                lineHeight: 1.1,
                letterSpacing: '-0.015em',
                color: 'var(--heading)',
              }}
            >
              Supervision & clinical consultation.
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {therapistServices.map((s, i) => (
              <ServiceCard key={i} service={s} accent />
            ))}
          </div>
        </div>

        {/* Other Offerings */}
        <div className="reveal">
          <div className="flex justify-between items-baseline gap-8 flex-wrap pb-6 mb-9 border-b" style={{ borderColor: 'var(--line)' }}>
            <span className="font-italic text-[18px] shrink-0" style={{ color: 'var(--terra-deep)' }}>
              &mdash; Other Offerings
            </span>
            <h3
              className="font-serif font-normal m-0 lg:text-right"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(24px, 2.8vw, 32px)',
                lineHeight: 1.1,
                letterSpacing: '-0.015em',
                color: 'var(--heading)',
              }}
            >
              Workshops, trainings & community.
            </h3>
          </div>
          <div
            className="grid grid-cols-1 lg:grid-cols-3"
            style={{ borderTop: '1px solid var(--line)' }}
          >
            {otherServices.map((s, i) => (
              <div
                key={i}
                className="py-8 lg:py-8 lg:pr-7 transition-colors duration-300 border-b lg:border-b-0 lg:border-r"
                style={{
                  borderColor: 'var(--line)',
                  paddingLeft: i > 0 ? '28px' : '0',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(178,106,62,0.04)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }}
              >
                <h4
                  className="font-serif font-normal mb-3"
                  style={{
                    fontVariationSettings: '"opsz" 144',
                    fontSize: '20px',
                    letterSpacing: '-0.01em',
                    color: 'var(--heading)',
                  }}
                >
                  {s.title}
                </h4>
                <p className="text-[14.5px] m-0" style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, accent }: { service: { title: string; description: string; link?: string }; accent: boolean }) {
  const titleContent = service.link ? (
    <a
      href={service.link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-terra-deep group/title"
      style={{ color: 'var(--heading)' }}
      onClick={(e) => e.stopPropagation()}
    >
      {service.title}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="opacity-50 group-hover/title:opacity-100 transition-opacity">
        <path d="M7 17L17 7M10 7h7v7" />
      </svg>
    </a>
  ) : (
    service.title
  );

  return (
    <article
      className="relative overflow-hidden rounded p-8 lg:p-9 transition-all duration-400 hover:-translate-y-1.5"
      style={{
        border: '1px solid var(--line)',
        background: accent ? 'var(--cream-2)' : 'var(--cream)',
        transitionProperty: 'transform, box-shadow',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow)';
        const before = e.currentTarget.querySelector('.card-accent-line') as HTMLElement;
        if (before) before.style.transform = 'scaleX(1)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        const before = e.currentTarget.querySelector('.card-accent-line') as HTMLElement;
        if (before) before.style.transform = 'scaleX(0)';
      }}
    >
      <div
        className="card-accent-line absolute top-0 left-0 right-0 h-[3px] origin-left transition-transform duration-500"
        style={{
          background: accent ? 'var(--moss)' : 'var(--terra)',
          transform: 'scaleX(0)',
          transitionTimingFunction: 'cubic-bezier(.2,.7,.2,1)',
        }}
      />
      <h3
        className="font-serif font-normal mb-3"
        style={{
          fontVariationSettings: '"opsz" 144',
          fontSize: '22px',
          letterSpacing: '-0.015em',
        }}
      >
        {titleContent}
      </h3>
      <p className="text-[14.5px] m-0" style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>
        {service.description}
      </p>
    </article>
  );
}
