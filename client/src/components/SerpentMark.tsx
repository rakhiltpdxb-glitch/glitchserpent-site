/**
 * Style: Serpent Constellation — compact angular cyan/green mark with an amber signal node.
 */
type SerpentMarkProps = { size?: number; className?: string };

export default function SerpentMark({ size = 42, className = "" }: SerpentMarkProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" fill="none">
      <path d="M34.6 5.5C22.3 1.9 11.2 8.5 11.2 18.2c0 8.3 12.3 7.3 17 11.7 4.2 4-1.1 9.2-8.3 8.4-4.1-.4-7.3-2.4-9.3-5.1" stroke="url(#markGradient)" strokeWidth="6" strokeLinecap="round" />
      <path d="M34.6 5.5C22.3 1.9 11.2 8.5 11.2 18.2c0 8.3 12.3 7.3 17 11.7" stroke="#D8FFF2" strokeWidth="1.15" strokeLinecap="round" opacity=".8" />
      <circle cx="34.6" cy="5.5" r="3.1" fill="#FFC857" />
      <circle cx="10.7" cy="33.2" r="2.2" fill="#42E8E0" />
      <defs>
        <linearGradient id="markGradient" x1="8" y1="5" x2="35" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#42E8E0" />
          <stop offset=".62" stopColor="#72F29B" />
          <stop offset="1" stopColor="#FFC857" />
        </linearGradient>
      </defs>
    </svg>
  );
}
