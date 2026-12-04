/**
 * The switch's picture: a sun over a blue sky with two layers of cloud, or a
 * moon over ink and stars, in one 64x28 SVG. Purely decorative (aria-hidden);
 * every state change is CSS keyed off <html data-theme> (theme-toggle.css).
 * The knob body is forwarded so the switch can squash it on click.
 */
import { forwardRef } from 'react';

const ARC_DAY = [
  { r: 34, fill: '#6EA1CD' },
  { r: 26, fill: '#82AED4' },
  { r: 18, fill: '#97BBDB' },
];
const ARC_NIGHT = [
  { r: 34, fill: '#232323' },
  { r: 26, fill: '#2C2C2C' },
  { r: 18, fill: '#363636' },
];
const CLOUDS_BACK = [
  [36, 26, 7],
  [44, 22, 7],
  [52, 18, 7],
  [60, 14, 7],
  [64, 23, 9],
];
const CLOUDS_FRONT = [
  [31, 31, 6],
  [39, 28, 6],
  [47, 25, 6],
  [55, 22, 6],
  [62, 27, 8],
];
// [x, y, size, twinkle delay in s]
const SPARKLES = [
  [12, 9, 3, 0],
  [30, 7, 2.4, 1.1],
  [25, 20, 2.6, 2.3],
];
const DOTS = [
  [7, 18, 0.8, 0.6],
  [18, 14, 0.7, 1.7],
  [36, 18, 0.6, 0.3],
  [40, 9, 0.6, 2.8],
];

/** Four-point star centred on (x, y). */
const sparkle = (x, y, s) =>
  `M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`;

export const ThemeToggleArt = forwardRef(function ThemeToggleArt(_props, knobRef) {
  return (
    <svg className="tt-art" viewBox="0 0 64 28" width="60" height="26" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="tt-clip">
          <rect width="64" height="28" rx="14" />
        </clipPath>
        <filter id="tt-glow" x="-1" y="-1" width="3" height="3">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <filter id="tt-soft" x="-0.5" y="-0.5" width="2" height="2">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
        <filter id="tt-haze" x="-0.2" y="-0.2" width="1.4" height="1.4">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
      </defs>
      <g clipPath="url(#tt-clip)">
        <g className="tt-night">
          <rect width="64" height="28" fill="#1A1A1A" />
          {ARC_NIGHT.map(a => (
            <circle key={a.r} cx="50" cy="14" r={a.r} fill={a.fill} />
          ))}
          <g className="tt-stars" fill="#F6EFDF">
            {SPARKLES.map(([x, y, s, delay]) => (
              <path key={`${x}-${y}`} d={sparkle(x, y, s)} style={{ '--tt-delay': `${delay}s` }} />
            ))}
            {DOTS.map(([x, y, r, delay]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} style={{ '--tt-delay': `${delay}s` }} />
            ))}
          </g>
        </g>
        <g className="tt-day">
          <rect width="64" height="28" fill="#5C95C6" />
          {ARC_DAY.map(a => (
            <circle key={a.r} cx="14" cy="14" r={a.r} fill={a.fill} />
          ))}
          {/* The far layer is softer and travels less: depth without a gradient. */}
          <g className="tt-clouds-back" filter="url(#tt-haze)">
            {CLOUDS_BACK.map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#D4E3F0" />
            ))}
          </g>
          <g className="tt-clouds-front">
            {CLOUDS_FRONT.map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#F6EFDF" />
            ))}
          </g>
        </g>
        {/* Recessed track: a blurred ink rim just inside the edge. */}
        <rect
          className="tt-inset"
          x="-1"
          y="0.5"
          width="66"
          height="29"
          rx="14.5"
          fill="none"
          stroke="#000"
          strokeWidth="3"
          filter="url(#tt-soft)"
        />
      </g>
      <g className="tt-knob">
        <g className="tt-knob-body" ref={knobRef}>
          <circle className="tt-sun-glow" cx="14" cy="14" r="11" fill="#FFD27F" filter="url(#tt-glow)" />
          <circle className="tt-moon-glow" cx="14" cy="14" r="11" fill="#F6EFDF" filter="url(#tt-glow)" />
          <circle cx="14.6" cy="15.8" r="10.6" fill="#000" opacity="0.32" filter="url(#tt-soft)" />
          <g className="tt-sun">
            <circle cx="14" cy="14" r="11" fill="#EEB462" stroke="#1A1A1A" strokeWidth="1" />
            <circle cx="11" cy="10.5" r="5.5" fill="#F6C987" />
          </g>
          <g className="tt-moon">
            <circle cx="14" cy="14" r="11" fill="#DAD5CA" stroke="#1A1A1A" strokeWidth="1" />
            <circle cx="17.5" cy="9" r="2.2" fill="#ABA59A" />
            <circle cx="10" cy="15" r="3" fill="#ABA59A" />
            <circle cx="17" cy="19" r="1.8" fill="#ABA59A" />
          </g>
        </g>
      </g>
    </svg>
  );
});
