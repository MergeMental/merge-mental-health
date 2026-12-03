const columns = [
  {
    title: 'Licensure',
    items: [
      '<strong>Licensed Clinical Social Worker</strong><br/>Florida & North Carolina',
      '<strong>Qualified Supervisor</strong><br/>State of Florida',
      '<strong>NASW Member</strong><br/>National Association of Social Workers',
    ],
  },
  {
    title: 'Education',
    items: [
      '<strong>Columbia University</strong><br/>M.S.S.W., Master of Science in Social Work &middot; Advanced Clinical Social Work Practice &middot; Mental Health, Health, and Disabilities',
      '<strong>Rutgers University</strong><br/>B.A., Bachelor of Art &middot; Psychology & Women\'s Studies',
    ],
  },
  {
    title: 'Certifications',
    items: [
      'Certified TIST Therapist (Janina Fisher\'s Parts Work)',
      'Certified EMDR & Flash Technique Therapist',
      'Integrated EMDR + IFS Trained Practitioner',
      'IFS-Informed Practitioner',
      'Polyvagal Certificate &middot; Polyvagal Institute (Dr. Stephen Porges)',
      'Certified Safe + Sound Protocol Practitioner (SSP)',
      'Certified Rest + Restore Protocol Practitioner (RRP)',
      'Certified Clinical Trauma Professional II',
      'Certified Clinical Anxiety Treatment Professional',
      'Certified Mindfulness Practitioner',
      'Mindful Self-Compassion Practitioner',
      'Havening Practitioner',
      'Registered Yoga Teacher',
      'Reiki Master',
      'Sound Healing Academy &middot; Crystal Bowls, Level I',
    ],
  },
];

interface CredentialsProps {
  showHeader?: boolean;
}

export default function Credentials({ showHeader = true }: CredentialsProps) {
  return (
    <section className="py-24 lg:py-[140px]" style={{ background: 'var(--cream-2)' }}>
      <div className="container-site">
        {/* Section Head */}
        {showHeader && (
        <div className="reveal max-w-[760px] mb-14 lg:mb-16">
          <span className="section-num mb-4">&mdash; 08</span>
          <h2
            className="font-serif font-light m-0 mb-6"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
            }}
          >
            Education &{' '}
            <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
              training.
            </em>
          </h2>
          <p className="text-[18px] leading-relaxed max-w-[620px]" style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>
            A continually evolving foundation in clinical social work, trauma research, somatic practice, and contemplative traditions.
          </p>
        </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          {columns.map((col, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
              <h3
                className="font-italic text-[18px] mb-6 pb-4 border-b"
                style={{ color: 'var(--terra-deep)', borderColor: 'var(--line)' }}
              >
                {col.title}
              </h3>
              <ul className="p-0 m-0 list-none">
                {col.items.map((item, j) => (
                  <li
                    key={j}
                    className="py-2.5 text-[14.5px] border-b"
                    style={{
                      color: 'var(--ink-soft)',
                      lineHeight: 1.5,
                      borderColor: 'var(--line-soft)',
                      borderStyle: 'dashed',
                    }}
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
