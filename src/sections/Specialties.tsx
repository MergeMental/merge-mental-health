interface Specialty {
  num: string;
  title: string;
  description: string;
  items: string[];
  wide?: boolean;
  wideLeft?: { extraText?: string };
  wideRight?: { label: string; items: string[] };
}

const specialties: Specialty[] = [
  {
    num: '— 01 / Complex Trauma',
    title: 'Complex PTSD & Developmental Trauma',
    description: 'Support for adults impacted by emotional neglect, chronic stress, attachment wounds, or unsafe relational dynamics. CPTSD often develops over time and shows up as layered patterns in emotions, relationships, and the body.',
    items: [
      'Feeling "on edge" or unsafe even when things are calm',
      'Strong emotional reactions that feel bigger than the situation',
      'Difficulty trusting others or feeling secure',
      'Persistent shame, self-criticism, "not enough"',
      'Feeling numb, disconnected, or shut down',
    ],
  },
  {
    num: '— 02 / Relational Patterns',
    title: 'Codependency',
    description: 'A relational pattern where self-worth becomes tied to being needed, helpful, or emotionally responsible for others. It is not a character flaw — it\'s a learned survival strategy from environments where emotional needs were inconsistent or unsafe.',
    items: [
      'Difficulty saying no',
      'Over-functioning in relationships',
      'Anxiety when others are upset or disappointed',
      'Tracking others\' emotions to stay safe',
      'Disconnection from your own needs & cues',
    ],
  },
  {
    num: '— 03 / Survival Patterns',
    title: 'People Pleasing',
    description: 'A nervous-system response where the body learns to stay hyper-attuned to others — scanning for cues, anticipating needs, adjusting automatically to avoid disconnection, rejection, or tension.',
    items: [
      'Saying yes when you mean no',
      'Over-explaining or apologizing',
      'Guilt & anxiety when setting boundaries',
      'Tension in the body around potential conflict',
      'Prioritizing others while losing yourself',
    ],
  },
  {
    num: '— 04 / Activation',
    title: 'Anxiety, Social Anxiety & Nervous System Dysregulation',
    description: 'When the body remains stuck in patterns of hypervigilance, tension, or shutdown — long after the situation has passed. Social anxiety often lives here too: a nervous system bracing for judgment, rejection, or being seen. Healing involves working with both the mind and the body to help the nervous system feel safe again.',
    items: [
      'Chronic anxiety, tension, or burnout',
      'Social anxiety & fear of being perceived',
      'Physical symptoms & chronic pain',
      'Intrusive memories or emotional triggers',
      'Feeling stuck in survival mode or disconnected from the body',
    ],
  },
  {
    num: '— 05 / Family of Origin',
    title: 'Adult Children of Alcoholics & Chaotic Family Systems',
    description: 'For adults who grew up in alcohol-affected families, or homes where unpredictability, instability, or emotional volatility shaped daily life. These environments often teach the nervous system to scan, anticipate, and adapt before its own needs can register — leaving patterns that can linger long into adulthood.',
    items: [],
    wide: true,
    wideLeft: {
      extraText: 'This work honors the resilience it took to survive those environments while gently helping you uncover what was buried underneath — your needs, your voice, your steady internal ground.',
    },
    wideRight: {
      label: 'Often shows up as',
      items: [
        'Hypervigilance & always "reading the room"',
        'Difficulty trusting your own perceptions or feelings',
        'Over-functioning, control, or fear of unpredictability',
        'Role reversal & the parentified-child experience',
        'Loyalty conflicts or guilt about your own healing',
        'Patterns repeating in adult relationships',
        'Trouble knowing what you want, need, or feel',
      ],
    },
  },
];

function SpecCard({ spec, index }: { spec: Specialty; index: number }) {
  return (
    <article
      className="reveal p-10 lg:p-12 transition-colors duration-400"
      style={{
        background: 'var(--cream)',
        transitionDelay: `${index * 0.05}s`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = 'var(--cream-2)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = 'var(--cream)';
      }}
    >
      <div className="font-italic mb-6 text-[15px] tracking-wide" style={{ color: 'var(--terra-deep)' }}>
        {spec.num}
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
        {spec.title}
      </h3>
      <p className="text-[15.5px] leading-relaxed mb-4" style={{ color: 'var(--ink-soft)' }}>
        {spec.description}
      </p>
      <ul className="mt-3.5 p-0 list-none">
        {spec.items.map((item, j) => (
          <li
            key={j}
            className="text-[14.5px] py-1.5 pl-5 relative border-b"
            style={{
              color: 'var(--ink-soft)',
              lineHeight: 1.55,
              borderColor: 'var(--line-soft)',
              borderStyle: 'dashed',
            }}
          >
            <span
              className="absolute left-0 top-4 w-2 h-px"
              style={{ background: 'var(--terra)' }}
            />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function WideCard({ spec, index }: { spec: Specialty; index: number }) {
  return (
    <article
      className="reveal col-span-1 md:col-span-2"
      style={{
        background: 'linear-gradient(180deg, var(--cream) 0%, var(--cream-2) 100%)',
        transitionDelay: `${index * 0.05}s`,
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr]">
        <div className="p-10 lg:p-14 md:border-r" style={{ borderColor: 'var(--line)' }}>
          <div className="font-italic mb-6 text-[15px] tracking-wide" style={{ color: 'var(--terra-deep)' }}>
            {spec.num}
          </div>
          <h3
            className="font-serif font-normal mb-5"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: '30px',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'var(--heading)',
            }}
          >
            {spec.title}
          </h3>
          <p className="text-[16px] leading-relaxed mb-4" style={{ color: 'var(--ink-soft)' }}>
            {spec.description}
          </p>
          {spec.wideLeft?.extraText && (
            <p className="text-[16px] leading-relaxed m-0" style={{ color: 'var(--ink-soft)' }}>
              {spec.wideLeft.extraText}
            </p>
          )}
        </div>
        <div
          className="p-10 lg:p-14 flex flex-col justify-center"
          style={{ background: 'rgba(178,106,62,0.04)' }}
        >
          <span
            className="inline-block text-[11px] tracking-[0.3em] uppercase pb-4 mb-5 border-b"
            style={{ color: 'var(--terra-deep)', borderColor: 'var(--line)' }}
          >
            {spec.wideRight?.label}
          </span>
          <ul className="p-0 m-0 list-none">
            {spec.wideRight?.items.map((item, j) => (
              <li
                key={j}
                className="text-[14.5px] py-2 pl-5 relative"
                style={{ color: 'var(--ink-soft)', lineHeight: 1.5 }}
              >
                <span
                  className="absolute left-0 top-[17px] w-2 h-px"
                  style={{ background: 'var(--terra)' }}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

interface SpecialtiesProps {
  showHeader?: boolean;
}

export default function Specialties({ showHeader = true }: SpecialtiesProps) {
  return (
    <section className="py-20 lg:py-24" id="specialties">
      <div className="container-site">
        {/* Section Head */}
        {showHeader && (
        <div className="reveal max-w-[760px] mb-16 lg:mb-20">
          <span className="section-num mb-4">&mdash; 01</span>
          <h2
            className="font-serif font-light m-0 mb-6"
            style={{
              fontVariationSettings: '"opsz" 144',
              fontSize: 'clamp(36px, 4.5vw, 64px)',
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
            }}
          >
            Areas of{' '}
            <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
              specialty.
            </em>
          </h2>
          <p
            className="text-[18px] leading-relaxed max-w-[620px]"
            style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}
          >
            There is no single modality that works for every person. Trauma and relational wounds show up differently in every nervous system — these are the core patterns I work with most often.
          </p>
        </div>
        )}

        {/* Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-px border"
          style={{ background: 'var(--line)', borderColor: 'var(--line)' }}
        >
          {specialties.map((spec, i) =>
            spec.wide ? (
              <WideCard key={i} spec={spec} index={i} />
            ) : (
              <SpecCard key={i} spec={spec} index={i} />
            )
          )}
        </div>
      </div>
    </section>
  );
}
