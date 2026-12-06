import PageLayout from '../components/PageLayout';
import FAQ from '../sections/FAQ';
import CrisisResources from '../sections/CrisisResources';
import CertificationBadges from '../components/CertificationBadges';

export default function FAQPage() {
  return (
    <PageLayout showContactCta={false}>
      {/* Page Header */}
      <div className="pt-16 pb-8 lg:pt-24 lg:pb-12">
        <div className="container-site">
          <div className="reveal max-w-[760px]">
            <span className="eyebrow mb-5">Questions & Resources</span>
            <h1
              className="font-serif font-light m-0"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(40px, 5vw, 72px)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
              }}
            >
              Common{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                questions
              </em>{' '}
              & support.
            </h1>
          </div>
        </div>
      </div>
      <FAQ showHeader={false} />
      <CrisisResources />
      <div className="py-16 lg:py-20">
        <CertificationBadges />
      </div>
    </PageLayout>
  );
}
