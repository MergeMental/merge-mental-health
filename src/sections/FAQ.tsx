import { useState } from 'react';

const faqs = [
  {
    q: 'How long are sessions?',
    a: 'Standard sessions are typically 50 minutes. For EMDR, IFS, and deeper trauma processing work, longer sessions (75\u201390 minutes) may be recommended to allow time to fully open, process, and close the session safely.',
  },
  {
    q: 'Do you offer online therapy?',
    a: 'Yes. Virtual sessions are available through a HIPAA-compliant secure platform for clients located in Florida and North Carolina. Many trauma-informed and somatic techniques translate beautifully to telehealth.',
  },
  {
    q: 'What can I expect in the first session?',
    a: "The first session is a chance to get to know each other. We'll talk about what brings you to therapy, your history at whatever pace feels right, and your goals. There's no pressure to share everything at once \u2014 we move at the speed of safety.",
  },
  {
    q: 'How do I know if trauma therapy is right for me?',
    a: "Trauma can show up in many ways \u2014 chronic anxiety, people-pleasing, feeling stuck, disconnection from the body, difficulty in relationships, or a persistent sense of \u2018not enough.\u2019 If any of this resonates, a consultation is a good place to start. We'll explore together whether this approach feels like the right fit.",
  },
  {
    q: 'Do you take insurance?',
    a: "Please reach out directly for the most current information on insurance, out-of-network reimbursement, and self-pay rates. I'm happy to provide a superbill for clients who would like to submit to their insurance for potential reimbursement.",
  },
  {
    q: 'How long does therapy take?',
    a: "Healing is not linear, and timelines vary. Some clients work together for several months around a specific concern; others stay longer for deeper, layered trauma work. We'll regularly check in about what feels supportive and revisit goals as you grow.",
  },
];

interface FAQProps {
  showHeader?: boolean;
}

export default function FAQ({ showHeader = true }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 lg:py-24" id="faq">
      <div className="container-site">
        {/* Section Head */}
        {showHeader && (
          <div className="reveal max-w-[760px] mb-14 lg:mb-16">
            <span className="section-num mb-4">&mdash; 09</span>
            <h2
              className="font-serif font-light m-0"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(36px, 4.5vw, 64px)',
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
              }}
            >
              Common{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                questions.
              </em>
            </h2>
          </div>
        )}

        {/* FAQ List */}
        <div className="border-t" style={{ borderColor: 'var(--line)' }}>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="reveal border-b"
                style={{ borderColor: 'var(--line)' }}
              >
                <button
                  className="w-full flex justify-between items-center gap-6 py-7 text-left transition-colors duration-300 hover:text-terra-deep"
                  style={{
                    color: isOpen ? 'var(--terra-deep)' : 'var(--heading)',
                  }}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span
                    className="font-serif font-normal"
                    style={{
                      fontVariationSettings: '"opsz" 144',
                      fontSize: '22px',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className="w-[30px] h-[30px] rounded-full border grid place-items-center flex-shrink-0 transition-all duration-400"
                    style={{
                      borderColor: isOpen ? 'var(--moss)' : 'var(--line)',
                      background: isOpen ? 'var(--moss)' : 'transparent',
                      color: isOpen ? 'var(--cream)' : 'var(--ink-soft)',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                  >
                    <span className="text-lg font-light">+</span>
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-400"
                  style={{
                    maxHeight: isOpen ? '400px' : '0px',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <p
                    className="text-[16px] pb-8 max-w-[760px]"
                    style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
