import React from "react";

/**
 * ArchFrame
 * Original scalloped Mughal ogee arch frame in antique gold (#C9A24B)
 * with top lotus finial and delicate corner ornaments.
 */
export function ArchFrame({
  children,
  className = "",
  strokeColor = "#C9A24B",
  accentColor = "#6B1426",
}) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Top Scalloped Mughal Arch Header SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 88"
        className="block w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top central finial / kalash */}
        <g stroke={strokeColor} fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M180 6 L180 18" />
          <circle cx="180" cy="6" r="2.2" fill={strokeColor} />
          <path d="M174 14 Q180 10 186 14" />
        </g>

        {/* Outer scalloped Mughal ogee arch */}
        <path
          d="M12,86 L12,68 C12,56 26,56 32,48 C38,40 48,44 58,36 C68,28 80,34 94,26 C108,18 124,25 142,20 C160,15 170,18 180,14 C190,18 200,15 218,20 C236,25 252,18 266,26 C280,34 292,28 302,36 C312,44 322,40 328,48 C334,56 348,56 348,68 L348,86"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner delicate double-line ogee arch */}
        <path
          d="M20,86 L20,70 C20,60 32,60 38,53 C44,46 53,49 62,42 C72,35 84,40 97,33 C110,26 125,31 142,27 C159,23 170,25 180,21 C190,25 201,23 218,27 C235,31 250,26 263,33 C276,40 288,35 298,42 C307,49 316,46 322,53 C328,60 340,60 340,70 L340,86"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Delicate corner spandrel flourishes */}
        <g stroke={strokeColor} strokeOpacity="0.65" fill="none" strokeWidth="1">
          <path d="M12 18 L60 18 M12 18 L12 52" />
          <path d="M22 28 C30 22 38 24 42 30 C35 32 28 32 22 28 Z" fill={accentColor} fillOpacity="0.1" />
          <path d="M348 18 L300 18 M348 18 L348 52" />
          <path d="M338 28 C330 22 322 24 318 30 C325 32 332 32 338 28 Z" fill={accentColor} fillOpacity="0.1" />
        </g>

        {/* Hanging mini filigree diamond at apex */}
        <path
          d="M180 28 L184 34 L180 40 L176 34 Z"
          fill={strokeColor}
          fillOpacity="0.85"
        />
      </svg>

      {/* Framed content body with vertical gold arch pillars */}
      <div
        className="relative mx-[12px] border-x border-b px-4 pb-6 pt-2 sm:px-6"
        style={{
          borderColor: strokeColor,
        }}
      >
        {/* Subtle inner hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[6px] bottom-[6px] top-0 border-x border-b opacity-45"
          style={{ borderColor: strokeColor }}
        />

        {/* Bottom center ornamental diamond */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border bg-ivory"
          style={{ borderColor: strokeColor }}
        />

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

export default ArchFrame;
