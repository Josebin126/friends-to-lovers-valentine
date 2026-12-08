import React, { useId } from 'react';

interface RealisticHeartBalloonProps {
  size?: number;
  className?: string;
  stringLength?: number;
  highlightAngle?: number;
  variant?: 'crimson' | 'cherry' | 'ruby';
}

/**
 * High-detail metallic Mylar red heart-shaped foil balloon with multi-stop
 * specular highlights, realistic crinkled edge shading, bottom tie neck,
 * and delicate hanging ribbon string.
 */
export const RealisticHeartBalloon: React.FC<RealisticHeartBalloonProps> = ({
  size = 110,
  className = '',
  stringLength = 130,
  highlightAngle = 0,
  variant = 'cherry',
}) => {
  const uid = useId().replace(/:/g, '');
  const height = Math.round(size * 0.94);
  const totalHeight = height + stringLength;

  const palettes = {
    cherry: {
      base: '#9E0820',
      mid: '#D91436',
      bright: '#FF4365',
      shadow: '#4E0210',
      rim: '#730417',
    },
    crimson: {
      base: '#84061B',
      mid: '#BE0D2C',
      bright: '#F73156',
      shadow: '#3E010C',
      rim: '#5B0312',
    },
    ruby: {
      base: '#AC0B28',
      mid: '#E11D48',
      bright: '#FF5C7C',
      shadow: '#520313',
      rim: '#7A051B',
    },
  }[variant];

  return (
    <div
      className={`pointer-events-none select-none inline-flex flex-col items-center ${className}`}
      style={{ width: size, height: totalHeight }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={totalHeight}
        viewBox={`0 0 200 ${200 + (stringLength / size) * 200}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible drop-shadow-[0_18px_28px_rgba(30,2,8,0.52)]"
      >
        <defs>
          {/* Main metallic foil body radial sheen */}
          <radialGradient
            id={`foil-body-${uid}`}
            cx="36%"
            cy="32%"
            r="68%"
            fx="32%"
            fy="28%"
          >
            <stop offset="0%" stopColor={palettes.bright} />
            <stop offset="28%" stopColor={palettes.mid} />
            <stop offset="68%" stopColor={palettes.base} />
            <stop offset="93%" stopColor={palettes.rim} />
            <stop offset="100%" stopColor={palettes.shadow} />
          </radialGradient>

          {/* Secondary right-lobe specular reflection */}
          <radialGradient id={`foil-right-${uid}`} cx="68%" cy="30%" r="36%">
            <stop offset="0%" stopColor="#FF9EB0" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#F43F5E" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#9E0820" stopOpacity="0" />
          </radialGradient>

          {/* Crisp glossy white-pink Mylar highlight on left lobe */}
          <linearGradient
            id={`foil-spec-${uid}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
            gradientTransform={`rotate(${highlightAngle})`}
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#FFD1DC" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Soft underside bounce light */}
          <linearGradient id={`foil-bounce-${uid}`} x1="50%" y1="100%" x2="50%" y2="40%">
            <stop offset="0%" stopColor="#FF7A94" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#84061B" stopOpacity="0" />
          </linearGradient>

          {/* Foil seam rim gradient */}
          <linearGradient id={`foil-seam-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF8FA3" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#5C0313" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FF6B85" stopOpacity="0.55" />
          </linearGradient>

          {/* Hanging ribbon gradient */}
          <linearGradient id={`ribbon-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE4EA" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#F2A6B5" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#FFF1E5" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Delicate hanging string / thin satin curling ribbon */}
        <path
          d={`M100 183 C ${96 + (highlightAngle % 5)} ${225}, ${105 - (highlightAngle % 4)} ${275}, 99 ${
            183 + (stringLength / size) * 192
          }`}
          stroke={`url(#ribbon-${uid})`}
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
        />

        {/* Foil neck / inflation tab at bottom center */}
        <path
          d="M93 173 L107 173 L109 185 C104 187 96 187 91 185 Z"
          fill={palettes.base}
          stroke={palettes.shadow}
          strokeWidth="1.2"
        />
        <ellipse cx="100" cy="178" rx="7.5" ry="2.6" fill="#FF9EB0" fillOpacity="0.45" />

        {/* Main heart foil body */}
        <path
          d="M100 176 C 95 171, 22 126, 15 68 C 10 31, 41 11, 69 16 C 85 19, 95 31, 100 42 C 105 31, 115 19, 131 16 C 159 11, 190 31, 185 68 C 178 126, 105 171, 100 176 Z"
          fill={`url(#foil-body-${uid})`}
          stroke={`url(#foil-seam-${uid})`}
          strokeWidth="2.4"
        />

        {/* Subtle inner seam bevel for real inflated Mylar rim */}
        <path
          d="M100 171 C 94 166, 28 123, 21 69 C 16 36, 44 18, 69 22 C 84 25, 94 36, 100 46 C 106 36, 116 25, 131 22 C 156 18, 184 36, 179 69 C 172 123, 106 166, 100 171 Z"
          fill="none"
          stroke="#46020E"
          strokeOpacity="0.42"
          strokeWidth="1.6"
        />

        {/* Right lobe warm specular glow */}
        <path
          d="M100 176 C 95 171, 22 126, 15 68 C 10 31, 41 11, 69 16 C 85 19, 95 31, 100 42 C 105 31, 115 19, 131 16 C 159 11, 190 31, 185 68 C 178 126, 105 171, 100 176 Z"
          fill={`url(#foil-right-${uid})`}
        />

        {/* Underside bounce reflection */}
        <path
          d="M100 176 C 95 171, 22 126, 15 68 C 10 31, 41 11, 69 16 C 85 19, 95 31, 100 42 C 105 31, 115 19, 131 16 C 159 11, 190 31, 185 68 C 178 126, 105 171, 100 176 Z"
          fill={`url(#foil-bounce-${uid})`}
        />

        {/* Foil crinkle folds near center dip and edges */}
        <path
          d="M99 44 C97 56, 98 67, 100 76"
          stroke="#4E0210"
          strokeOpacity="0.52"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M102 45 C106 53, 110 58, 113 64"
          stroke="#FFB3C1"
          strokeOpacity="0.35"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M38 104 C48 118, 60 130, 72 141"
          stroke="#46020E"
          strokeOpacity="0.35"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M161 102 C152 117, 141 129, 129 140"
          stroke="#FFE0E7"
          strokeOpacity="0.22"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* High-gloss Mylar specular highlights */}
        <ellipse
          cx="54"
          cy="46"
          rx="18"
          ry="9.5"
          transform="rotate(-26 54 46)"
          fill={`url(#foil-spec-${uid})`}
        />
        <ellipse
          cx="40"
          cy="63"
          rx="5.5"
          ry="3"
          transform="rotate(-48 40 63)"
          fill="#FFFFFF"
          fillOpacity="0.72"
        />
        <ellipse
          cx="144"
          cy="44"
          rx="12"
          ry="5.5"
          transform="rotate(24 144 44)"
          fill="#FFD6DF"
          fillOpacity="0.55"
        />
        <path
          d="M167 60 C166 78, 160 93, 150 107"
          stroke="#FFE5EC"
          strokeOpacity="0.36"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
