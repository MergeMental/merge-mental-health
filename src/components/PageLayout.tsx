import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import CrisisBar from './CrisisBar';
import Navigation from './Navigation';
import Footer from './Footer';
import CertificationBadges from './CertificationBadges';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PageLayoutProps {
  children: React.ReactNode;
  showContactCta?: boolean;
}

export default function PageLayout({ children, showContactCta = true }: PageLayoutProps) {
  const location = useLocation();
  useScrollReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="bg-grain min-h-screen" style={{ background: 'var(--cream)' }}>
      <CrisisBar />
      <Navigation />
      <main>{children}</main>
      {showContactCta && <ContactCta />}
      <Footer />
    </div>
  );
}

function ContactCta() {
  return (
    <section
      className="relative overflow-hidden text-center py-20 lg:py-28"
      style={{
        background: 'var(--cream-2)',
        borderTop: '1px solid var(--line-soft)',
      }}
    >
      <div
        className="absolute -top-[150px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(199,149,114,0.12), transparent 65%)',
        }}
      />
      <div className="container-site relative z-10">
        <h2
          className="reveal font-serif font-light m-0 mb-6"
          style={{
            fontVariationSettings: '"opsz" 144',
            fontSize: 'clamp(32px, 4vw, 56px)',
            lineHeight: 1.04,
            letterSpacing: '-0.025em',
          }}
        >
          Ready to begin the work of{' '}
          <em className="font-italic font-normal" style={{ color: 'var(--terra-deep)' }}>
            coming home
          </em>{' '}
          to yourself?
        </h2>
        <p
          className="reveal text-[18px] mx-auto mb-8 max-w-[500px]"
          style={{ color: 'var(--ink-soft)', lineHeight: 1.55, transitionDelay: '0.1s' }}
        >
          Schedule a consultation to talk about what brings you here and whether we'd be a good fit.
        </p>
        <div className="reveal flex gap-4 flex-wrap justify-center" style={{ transitionDelay: '0.15s' }}>
          <a
            href="mailto:hello@mergementalhealth.com"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-[14.5px] tracking-wide transition-all duration-300"
            style={{ background: 'var(--moss)', color: 'var(--cream)' }}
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
          <Link
            to="/faq"
            className="inline-flex items-center gap-2.5 px-1 py-4 text-[14.5px] tracking-wide transition-colors duration-300"
            style={{ color: 'var(--heading)', borderBottom: '1px solid var(--ink)', borderRadius: 0 }}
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
            Read the FAQ
          </Link>
        </div>
        <div className="mt-14 lg:mt-16">
          <CertificationBadges />
        </div>
      </div>
    </section>
  );
}
