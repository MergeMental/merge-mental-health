import PageLayout from '../components/PageLayout';
import Approach from '../sections/Approach';
import WhyWorkWithMe from '../sections/WhyWorkWithMe';
import Somatic from '../sections/Somatic';
import Values from '../sections/Values';

export default function ApproachPage() {
  return (
    <PageLayout>
      {/* Page Header */}
      <div className="pt-16 pb-8 lg:pt-24 lg:pb-12">
        <div className="container-site">
          <div className="reveal max-w-[760px]">
            <span className="eyebrow mb-5">The Work</span>
            <h1
              className="font-serif font-light m-0"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(40px, 5vw, 72px)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
              }}
            >
              An integrative{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                approach
              </em>{' '}
              to healing.
            </h1>
          </div>
        </div>
      </div>
      <Approach showHeader={false} />
      <WhyWorkWithMe />
      <Somatic />
      <Values />
    </PageLayout>
  );
}
