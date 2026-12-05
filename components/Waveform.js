const bars = Array.from({ length: 64 }, (_, i) => {
  const h = 18 + Math.abs(Math.sin(i * 0.55) * 60 + Math.sin(i * 0.17) * 22);
  return Math.round(Math.min(h, 100));
});

export default function Waveform() {
  return (
    <div className="wave" aria-hidden="true">
      {bars.map((h, i) => (
        <span key={i} style={{ "--h": `${h}%`, "--d": `${i * 28}ms` }} />
      ))}
    </div>
  );
}
