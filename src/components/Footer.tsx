import { useEffect } from 'react';

export default function Footer() {
  useEffect(() => {
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = String(new Date().getFullYear());
  }, []);

  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--cream)' }} className="pt-20 pb-8">
      <div className="container-site">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-16 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={`${import.meta.env.BASE_URL}logo-nav.png`}
                alt="Merge Mental Health"
                className="w-[32px] h-[32px]"
                style={{ objectFit: 'contain', opacity: 0.9 }}
              />
              <span
                className="font-serif font-light text-[26px]"
                style={{ letterSpacing: '-0.015em', color: 'var(--cream)' }}
              >
                Merge Mental Health
              </span>
            </div>
            <p className="text-[14.5px] m-0 max-w-[340px]" style={{ color: 'rgba(244,236,222,0.6)', lineHeight: 1.65 }}>
              Integrative, holistic, somatic, body-based therapy for healing the mind, body, and nervous system. Embodied trauma work with Dora Damico, LCSW.
            </p>
          </div>

          {/* Practice */}
          <div>
            <h4
              className="text-[11px] tracking-[0.28em] uppercase mb-5 font-medium"
              style={{ color: 'var(--clay)' }}
            >
              Practice
            </h4>
            <div className="flex flex-col gap-1">
              {[
                { href: '#approach', label: 'Approach' },
                { href: '#specialties', label: 'Specialties' },
                { href: '#services', label: 'Services' },
                { href: '#about', label: 'About Dora' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[14.5px] transition-colors duration-300 hover:text-cream"
                  style={{ color: 'rgba(244,236,222,0.7)', lineHeight: 1.8 }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4
              className="text-[11px] tracking-[0.28em] uppercase mb-5 font-medium"
              style={{ color: 'var(--clay)' }}
            >
              Connect
            </h4>
            <div className="flex flex-col gap-1">
              <a
                href="mailto:hello@mergementalhealth.com"
                className="text-[14.5px] transition-colors duration-300 hover:text-cream"
                style={{ color: 'rgba(244,236,222,0.7)', lineHeight: 1.8 }}
              >
                Email
              </a>
              <a
                href="#contact"
                className="text-[14.5px] transition-colors duration-300 hover:text-cream"
                style={{ color: 'rgba(244,236,222,0.7)', lineHeight: 1.8 }}
              >
                Schedule
              </a>
              <a
                href="mailto:hello@mergementalhealth.com?subject=Client%20Portal%20Access"
                className="text-[14.5px] transition-colors duration-300 hover:text-cream"
                style={{ color: 'rgba(244,236,222,0.7)', lineHeight: 1.8 }}
              >
                Client Portal
              </a>
              <a
                href="#faq"
                className="text-[14.5px] transition-colors duration-300 hover:text-cream"
                style={{ color: 'rgba(244,236,222,0.7)', lineHeight: 1.8 }}
              >
                FAQ
              </a>
              <a
                href="#resources"
                className="text-[14.5px] transition-colors duration-300 hover:text-cream"
                style={{ color: 'rgba(244,236,222,0.7)', lineHeight: 1.8 }}
              >
                Resources
              </a>
            </div>
          </div>

          {/* Locations */}
          <div>
            <h4
              className="text-[11px] tracking-[0.28em] uppercase mb-5 font-medium"
              style={{ color: 'var(--clay)' }}
            >
              Locations
            </h4>
            <div className="flex flex-col gap-1">
              {['In-Person \u00b7 Florida', 'Virtual \u00b7 FL & NC', 'HIPAA-Compliant Telehealth'].map((line, i) => (
                <p key={i} className="text-[14.5px] m-0" style={{ color: 'rgba(244,236,222,0.7)', lineHeight: 1.8 }}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div
          className="p-6 rounded mb-8 text-[13px]"
          style={{
            background: 'rgba(178,106,62,0.12)',
            borderLeft: '2px solid var(--terra)',
            color: 'rgba(244,236,222,0.7)',
            lineHeight: 1.65,
          }}
        >
          <strong style={{ color: 'var(--clay)' }}>The client portal is not to be used for emergency situations.</strong>{' '}
          If you or others are in immediate danger or experiencing a medical emergency, call{' '}
          <a href="tel:911" style={{ color: 'var(--clay)', borderBottom: '1px solid rgba(201,149,114,0.5)' }}>911</a>.
          For crisis support, text or call{' '}
          <a href="tel:988" style={{ color: 'var(--clay)', borderBottom: '1px solid rgba(201,149,114,0.5)' }}>988</a>,
          or go to your nearest mental health receiving facility. MMH provides outpatient services and is not a crisis facility.
        </div>

        {/* Bottom */}
        <div
          className="flex justify-between flex-wrap gap-4 pt-6 text-[12px] tracking-wide"
          style={{ color: 'rgba(244,236,222,0.45)', borderTop: '1px solid rgba(244,236,222,0.1)' }}
        >
          <span>&copy; <span id="yr"></span> Merge Mental Health, LLC &middot; All rights reserved.</span>
          <span>Licensed Clinical Social Worker &middot; FL & NC</span>
        </div>
      </div>
    </footer>
  );
}
