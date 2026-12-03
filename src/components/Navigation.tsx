import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/approach', label: 'Approach' },
    { to: '/specialties', label: 'Specialties' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/faq', label: 'FAQ' },
  ];

  return (
    <nav
      className="sticky top-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(244,236,222,0.92)' : 'rgba(244,236,222,0.85)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line-soft)',
      }}
    >
      <div className="container-site flex justify-between items-center gap-6 py-[18px]">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Merge Mental Health home">
          <img
            src={`${import.meta.env.BASE_URL}logo-nav.png`}
            alt="Merge Mental Health"
            className="w-[36px] h-[36px] flex-shrink-0"
            style={{ objectFit: 'contain' }}
          />
          <div>
            <div
              className="font-serif font-normal text-[19px] tracking-tight"
              style={{ color: 'var(--heading)' }}
            >
              Merge Mental Health
            </div>
            <div
              className="block font-sans text-[10px] tracking-[0.22em] uppercase mt-0.5"
              style={{ color: 'var(--ink-soft)' }}
            >
              Dora Damico, LCSW
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8 text-[14px] tracking-wide">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="relative pb-1 transition-colors duration-300 hover:text-terra-deep group"
                style={{ color: isActive ? 'var(--terra-deep)' : 'var(--ink)' }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 right-0 h-px origin-left transition-transform duration-[400ms]"
                  style={{
                    background: 'var(--terra)',
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    transitionTimingFunction: 'cubic-bezier(.2,.7,.2,1)',
                  }}
                />
                {!isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-px bg-terra origin-left scale-x-0 transition-transform duration-[400ms] group-hover:scale-x-100"
                    style={{ transitionTimingFunction: 'cubic-bezier(.2,.7,.2,1)' }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            to="/#contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] tracking-wider transition-all duration-300 hover:-translate-y-px"
            style={{ background: 'var(--moss)', color: 'var(--cream)' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'var(--terra-deep)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'var(--moss)';
            }}
          >
            Begin Therapy &rarr;
          </Link>
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden container-site pb-6 border-t" style={{ borderColor: 'var(--line-soft)' }}>
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[15px] py-1"
                style={{
                  color: location.pathname === link.to ? 'var(--terra-deep)' : 'var(--ink)',
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] tracking-wider mt-2"
              style={{ background: 'var(--moss)', color: 'var(--cream)' }}
            >
              Begin Therapy &rarr;
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
