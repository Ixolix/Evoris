export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Evoris" className="mark">
      <defs>
        <linearGradient id="evg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7be0ff" /><stop offset="1" stopColor="#2a5cff" /></linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="#0d0f14" stroke="url(#evg)" strokeWidth="2" />
      <rect x="14" y="13" width="4" height="22" rx="2" fill="url(#evg)" />
      <rect x="14" y="13" width="20" height="4" rx="2" fill="url(#evg)" />
      <rect x="14" y="22" width="13" height="4" rx="2" fill="url(#evg)" />
      <rect x="14" y="31" width="20" height="4" rx="2" fill="url(#evg)" />
      <circle cx="33" cy="24" r="2.6" fill="#7be0ff" />
    </svg>
  );
}
