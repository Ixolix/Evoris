export default function MicIcon({ color = "#2D4BFF" }) {
  return (
    <svg viewBox="0 0 120 160" role="img" aria-hidden="true" className="mic">
      <rect x="40" y="10" width="40" height="82" rx="20" fill={color} />
      <path d="M44 34h32M44 46h32M44 58h32" stroke="#fff" strokeOpacity=".5" strokeWidth="3" />
      <path d="M26 74v6a34 34 0 0 0 68 0v-6" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
      <path d="M60 114v26M42 144h36" stroke={color} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
