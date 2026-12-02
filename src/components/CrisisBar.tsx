export default function CrisisBar() {
  return (
    <div
      className="relative z-50 text-center py-2.5 px-6 text-[13px] tracking-wide"
      style={{ background: 'var(--moss-deep)', color: 'var(--cream)', fontFamily: 'var(--sans)' }}
    >
      <strong className="font-semibold">If you are in crisis</strong>
      <span className="mx-1">&middot;</span>
      Call{' '}
      <a href="tel:911" className="border-b pb-px mx-1.5" style={{ borderColor: 'rgba(244,236,222,0.4)' }}>
        911
      </a>
      <span className="mx-1">&middot;</span>
      Text or call{' '}
      <a href="tel:988" className="border-b pb-px mx-1.5" style={{ borderColor: 'rgba(244,236,222,0.4)' }}>
        988
      </a>
      <span className="mx-1">&middot;</span>
      Or go to your nearest mental health receiving facility.
    </div>
  );
}
