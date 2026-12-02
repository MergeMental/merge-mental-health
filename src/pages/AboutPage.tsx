import PageLayout from '../components/PageLayout';
import MeetDora from '../sections/MeetDora';
import Credentials from '../sections/Credentials';

export default function AboutPage() {
  return (
    <PageLayout>
      {/* Page Header */}
      <div className="pt-16 pb-8 lg:pt-24 lg:pb-12">
        <div className="container-site">
          <div className="reveal max-w-[760px]">
            <span className="eyebrow mb-5">The Therapist</span>
            <h1
              className="font-serif font-light m-0"
              style={{
                fontVariationSettings: '"opsz" 144',
                fontSize: 'clamp(40px, 5vw, 72px)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
              }}
            >
              Meet{' '}
              <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
                Dora.
              </em>
            </h1>
          </div>
        </div>
      </div>
      <MeetDora showHeader={false} />
      <Credentials showHeader={false} />
    </PageLayout>
  );
}
