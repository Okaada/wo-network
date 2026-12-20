// Mark traced square-by-square from public/images/wo.png (150x65 raster), so it stays sharp at any size.
export const squares: [number, number, number, boolean?][] = [
  // [x, y, size, deep?]
  [0, 25, 7],
  [3, 35, 4],
  [9, 34, 8, true],
  [17, 32, 4],
  [10, 45, 6],
  [20, 41, 7],
  [28, 40, 7, true],
  [37, 40, 10],
  [27, 24, 14],
  [21, 51, 14],
  [44, 31, 7],
  [38, 17, 5],
  [43, 20, 9, true],
  [44, 10, 8],
  [54, 20, 5],
  [54, 7, 6],
  [61, 0, 5],
];

export const LogoMark = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 66 65" className={className} aria-hidden="true">
    {squares.map(([x, y, s, deep]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width={s} height={s} rx={s * 0.16} fill={deep ? '#f3aa2d' : '#ffc929'} />
    ))}
  </svg>
);

const Logo = ({ className = '' }: { className?: string }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <LogoMark className="h-11 w-auto" />
    <span className="flex flex-col leading-none">
      <span className="font-logo text-[1.65rem] font-extrabold tracking-[-0.02em]">W.O</span>
      <span className="font-logo text-[0.95rem] font-medium tracking-[0.01em] opacity-80">network</span>
    </span>
  </span>
);

export default Logo;
