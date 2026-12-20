// Decorative Code 39-style bars derived from the serial text; deterministic so server and client match.
const Barcode = ({ value, className = '' }: { value: string; className?: string }) => {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (const ch of `*${value}*`) {
    const c = ch.charCodeAt(0);
    for (let i = 0; i < 5; i++) {
      const w = (c >> i) & 1 ? 3 : 1;
      bars.push({ x, w });
      x += w + ((c >> (i + 2)) & 1 ? 2 : 1);
    }
    x += 2;
  }
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className={className} aria-hidden="true">
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y="0" width={b.w} height="40" fill="currentColor" />
      ))}
    </svg>
  );
};

export default Barcode;
