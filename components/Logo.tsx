/**
 * Brand mark: a geometric "J" with an amber signal node, on an ink tile.
 * Same artwork as app/icon.svg, public/logo.svg and public/brand/logo-mark.svg; keep them in sync.
 */
export function LogoMark({ size = 34, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className="logo-mark"
    >
      <rect width="96" height="96" rx="22" fill="#0b1311" />
      <rect x=".5" y=".5" width="95" height="95" rx="21.5" fill="none" stroke="#ffffff" strokeOpacity=".1" />
      <g transform="translate(48 48) scale(.7) translate(-45 -49.5)">
        <path d="M58 14H74V56A29 29 0 0 1 16 56H32A13 13 0 0 0 58 56Z" fill="#e7f7f3" />
        <rect x="16" y="30" width="16" height="16" rx="3" fill="#fbbf24" />
      </g>
    </svg>
  );
}
/** Mark + name, used in the nav and footer. */
export default function Logo({ showRole = false }: { showRole?: boolean }) {
  return (
    <>
      <LogoMark />
      <span className="brand-name">Jaspreet Singh</span>
      {showRole && <span className="brand-role">AI Engineer</span>}
    </>
  );
}

