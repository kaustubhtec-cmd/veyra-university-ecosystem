export function VeyraCrest({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-label="VEYRA University Crest">
      <defs>
        <linearGradient id="veyraGold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9E8BE" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9B701D" />
        </linearGradient>
      </defs>
      {/* Graduation Cap */}
      <polygon points="50,8 72,17 50,26 28,17" fill="url(#veyraGold)" />
      <path d="M37 21V28C37 30.5 43 32.5 50 32.5C57 32.5 63 30.5 63 28V21" stroke="url(#veyraGold)" strokeWidth="2.4" fill="none" />
      <line x1="70" y1="18" x2="70" y2="29" stroke="url(#veyraGold)" strokeWidth="2" />
      <circle cx="70" cy="30.5" r="2" fill="url(#veyraGold)" />

      {/* Left Laurel Wreath */}
      <path d="M32 34C18 46 18 68 34 83C39 87 44 89 48 90" stroke="url(#veyraGold)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M26 42L18 39M22 52L14 51M22 63L15 65M26 73L20 77M34 82L30 88" stroke="url(#veyraGold)" strokeWidth="2.4" strokeLinecap="round" />

      {/* Right Laurel Wreath */}
      <path d="M68 34C82 46 82 68 66 83C61 87 56 89 52 90" stroke="url(#veyraGold)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M74 42L82 39M78 52L86 51M78 63L85 65M74 73L80 77M66 82L70 88" stroke="url(#veyraGold)" strokeWidth="2.4" strokeLinecap="round" />

      {/* Serif V Emblem */}
      <path d="M35 42L50 77L65 42H57.5L50 61.5L42.5 42H35Z" fill="url(#veyraGold)" />
      <rect x="33" y="40" width="11" height="2.2" fill="url(#veyraGold)" />
      <rect x="56" y="40" width="11" height="2.2" fill="url(#veyraGold)" />
    </svg>
  );
}
