const badges = [
  { src: 'badge-tist.png', alt: 'TIST Certified — Academy of Therapy Wisdom' },
  { src: 'badge-cctp2.png', alt: 'Certified Clinical Trauma Professional, Level II' },
  { src: 'badge-ccatp.png', alt: 'Certified Clinical Anxiety Treatment Professional' },
  { src: 'badge-cmip.png', alt: 'Certified Mindfulness-Informed Professional' },
  { src: 'badge-ssp.png', alt: 'Safe and Sound Protocol — Trained and Certified' },
  { src: 'badge-rrp.png', alt: 'Rest and Restore Protocol — Trained and Certified' },
];

export default function CertificationBadges() {
  return (
    <div
      className="reveal flex flex-wrap justify-center items-center gap-7 lg:gap-11"
      style={{ transitionDelay: '0.2s' }}
    >
      {badges.map((b) => (
        <div
          key={b.src}
          className="w-[112px] h-[112px] lg:w-[132px] lg:h-[132px] rounded-full flex items-center justify-center transition-transform duration-300 hover:-translate-y-1"
          style={{
            background: '#fff',
            border: '1px solid var(--line)',
            boxShadow: 'var(--shadow)',
          }}
          title={b.alt}
        >
          <img
            src={`${import.meta.env.BASE_URL}${b.src}`}
            alt={b.alt}
            className="w-[88%] h-[88%] object-contain rounded-full"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
