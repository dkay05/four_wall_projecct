import { site } from "@/content/site";

const top = ["F", "I", "F", "T", "H"];
const bottom = ["W", "A", "L", "L"];

type Props = {
  className?: string;
  /** Off-white lettering for dark backgrounds. */
  inverted?: boolean;
  /** Solid boxes, so the logo stays readable over photos. */
  plate?: boolean;
};

/** Built-in logo, 240x150. Set `logoSrc` in content/site.ts to use public/logo.svg. */
export function Logo({ className = "", inverted = false, plate = false }: Props) {
  if (site.logoSrc) {
    return (
      // A plain <img> keeps the SVG crisp and needs no image optimiser settings.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={site.logoSrc}
        alt={site.name}
        width={240}
        height={150}
        className={`${className} ${inverted || plate ? "bg-offwhite" : ""}`}
      />
    );
  }

  const ink = inverted ? "var(--color-offwhite)" : "var(--color-charcoal)";
  const paper = inverted ? "var(--color-charcoal)" : "var(--color-offwhite)";
  const smooth = { transition: "fill .4s, stroke .4s, fill-opacity .4s" };
  const box = (x: number, y: number, letter?: string) => (
    <g key={`${x}-${y}`}>
      <rect
        x={x + 1}
        y={y + 1}
        width={47}
        height={47}
        fill={letter ? paper : "var(--color-mustard)"}
        fillOpacity={letter && !plate ? 0 : 1}
        stroke={ink}
        strokeWidth={1.5}
        style={smooth}
      />
      {letter && (
        <text
          x={x + 24.5}
          y={y + 37}
          textAnchor="middle"
          fontSize={36}
          fontFamily="var(--font-heading)"
          fill={ink}
          style={smooth}
        >
          {letter}
        </text>
      )}
    </g>
  );

  return (
    <svg viewBox="0 0 240 150" role="img" aria-label={site.name} className={className}>
      <rect y={98} width={240} height={52} fill={paper} fillOpacity={plate ? 1 : 0} style={smooth} />
      {top.map((l, i) => box(i * 47.75, 0, l))}
      {bottom.map((l, i) => box(i * 47.75, 48, l))}
      {box(4 * 47.75, 48)}
      <text
        x={3}
        y={136}
        fontSize={28}
        textLength={234}
        lengthAdjust="spacing"
        fontFamily="var(--font-sub)"
        fill={ink}
        style={smooth}
      >
        STUDIO
      </text>
    </svg>
  );
}
