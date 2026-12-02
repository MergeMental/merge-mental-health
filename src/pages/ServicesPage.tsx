import PageLayout from '../components/PageLayout';
import Services from '../sections/Services';

export default function ServicesPage() {
  return (
    <PageLayout>
      {/* Page Header */}
      <div className="pt-16 pb-8 lg:pt-24 lg:pb-12">
        <div className="container-site">
          <div className="reveal max-w-[760px]">
            <span className="eyebrow mb-5">How We Work Together</span>
            <h1
              className="font-serif font-light m-0"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(40px, 5vw, 72px)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
              }}
            >
              Ways to{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                work together.
              </em>
            </h1>
          </div>
        </div>
      </div>
      <Services showHeader={false} />
    </PageLayout>
  );
}
