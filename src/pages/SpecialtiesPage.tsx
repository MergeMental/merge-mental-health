import PageLayout from '../components/PageLayout';
import Specialties from '../sections/Specialties';
import AlsoSupporting from '../sections/AlsoSupporting';

export default function SpecialtiesPage() {
  return (
    <PageLayout>
      {/* Page Header */}
      <div className="pt-16 pb-8 lg:pt-24 lg:pb-12">
        <div className="container-site">
          <div className="reveal max-w-[760px]">
            <span className="eyebrow mb-5">The Practice</span>
            <h1
              className="font-serif font-light m-0"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(40px, 5vw, 72px)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
              }}
            >
              Areas of{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                specialty.
              </em>
            </h1>
          </div>
        </div>
      </div>
      <Specialties showHeader={false} />
      <AlsoSupporting />
    </PageLayout>
  );
}
