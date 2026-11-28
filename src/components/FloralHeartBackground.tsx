import React from 'react';

/**
 * Organic, non-grid scattered pattern of cute flowers and little hearts
 * styled in Ulukah Nail Studio's signature pastel pink, cream, and warm gold palette.
 */
export const FloralHeartBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Base soft cream-blush atmospheric wash */}
      <div className="absolute inset-0 bg-[#FFFDFB]" />
      <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-rose-100/45 blur-3xl" />
      <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-amber-50/60 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-[560px] h-[420px] rounded-full bg-rose-100/35 blur-3xl" />

      {/* Seamless organic scattered SVG tile (520x520) */}
      <svg
        className="w-full h-full opacity-90"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Reusable 5-petal cute blossom */}
          <g id="cute-blossom">
            <ellipse cx="0" cy="-11" rx="6.2" ry="9.5" />
            <ellipse cx="0" cy="-11" rx="6.2" ry="9.5" transform="rotate(72)" />
            <ellipse cx="0" cy="-11" rx="6.2" ry="9.5" transform="rotate(144)" />
            <ellipse cx="0" cy="-11" rx="6.2" ry="9.5" transform="rotate(216)" />
            <ellipse cx="0" cy="-11" rx="6.2" ry="9.5" transform="rotate(288)" />
          </g>

          {/* Reusable 6-petal dainty daisy */}
          <g id="dainty-daisy">
            <ellipse cx="0" cy="-9.5" rx="4.2" ry="8" />
            <ellipse cx="0" cy="-9.5" rx="4.2" ry="8" transform="rotate(60)" />
            <ellipse cx="0" cy="-9.5" rx="4.2" ry="8" transform="rotate(120)" />
            <ellipse cx="0" cy="-9.5" rx="4.2" ry="8" transform="rotate(180)" />
            <ellipse cx="0" cy="-9.5" rx="4.2" ry="8" transform="rotate(240)" />
            <ellipse cx="0" cy="-9.5" rx="4.2" ry="8" transform="rotate(300)" />
          </g>

          {/* Reusable cute plump heart */}
          <path
            id="cute-heart"
            d="M0,4.5 C-0.5,3.8 -8.5,-1.2 -8.5,-5.8 C-8.5,-8.8 -6.1,-11 -3.3,-11 C-1.6,-11 -0.4,-10.1 0,-9 C0.4,-10.1 1.6,-11 3.3,-11 C6.1,-11 8.5,-8.8 8.5,-5.8 C8.5,-1.2 0.5,3.8 0,4.5 Z"
          />

          {/* Reusable tiny 4-petal bud */}
          <g id="tiny-bud">
            <circle cx="0" cy="-5.5" r="4.3" />
            <circle cx="5.5" cy="0" r="4.3" />
            <circle cx="0" cy="5.5" r="4.3" />
            <circle cx="-5.5" cy="0" r="4.3" />
          </g>

          {/* Organic scattered tile — carefully staggered so nothing aligns in stiff rows/columns */}
          <pattern
            id="ulukah-floral-hearts"
            width="520"
            height="520"
            patternUnits="userSpaceOnUse"
          >
            {/* 1. Top-left cluster: large soft sakura blossom + tiny tilted gold heart */}
            <g transform="translate(64, 72) rotate(-18) scale(1.15)">
              <use href="#cute-blossom" fill="#FAD4DF" opacity="0.72" />
              <circle cx="0" cy="0" r="4.5" fill="#E6C27A" opacity="0.85" />
              <circle cx="-1.5" cy="-1.2" r="1.2" fill="#FFF8EB" opacity="0.9" />
            </g>
            <g transform="translate(114, 46) rotate(22) scale(0.72)">
              <use href="#cute-heart" fill="none" stroke="#D9B066" strokeWidth="1.9" opacity="0.75" />
            </g>
            <g transform="translate(34, 118) rotate(-28) scale(0.65)">
              <use href="#cute-heart" fill="#F4A9BE" opacity="0.65" />
            </g>

            {/* 2. Upper-middle: airy daisy + scattered petals */}
            <g transform="translate(228, 56) rotate(27) scale(0.92)">
              <use href="#dainty-daisy" fill="#FFE6EE" stroke="#F4BCCB" strokeWidth="0.8" opacity="0.85" />
              <circle cx="0" cy="0" r="4" fill="#DFB468" opacity="0.8" />
            </g>
            <g transform="translate(178, 126) rotate(14) scale(0.85)">
              <use href="#cute-heart" fill="#FAD2DF" opacity="0.72" />
            </g>
            <circle cx="268" cy="108" r="2.6" fill="#E6C27A" opacity="0.55" />
            <ellipse cx="204" cy="96" rx="3.2" ry="1.8" transform="rotate(35 204 96)" fill="#F6B8C9" opacity="0.55" />

            {/* 3. Top-right area: dual blossoms & rose heart */}
            <g transform="translate(372, 86) rotate(42) scale(1.02)">
              <use href="#tiny-bud" fill="#F8C8D6" opacity="0.72" />
              <circle cx="0" cy="0" r="3.4" fill="#DFB468" opacity="0.85" />
            </g>
            <g transform="translate(446, 52) rotate(-14) scale(0.95)">
              <use href="#cute-heart" fill="#F5ADC1" opacity="0.6" />
            </g>
            <g transform="translate(476, 134) rotate(-32) scale(0.88)">
              <use href="#cute-blossom" fill="#FFE8F0" stroke="#F3BAC9" strokeWidth="0.9" opacity="0.82" />
              <circle cx="0" cy="0" r="4" fill="#E2BA70" opacity="0.8" />
            </g>

            {/* 4. Mid-left band: tucked wildflower + gold-accented heart */}
            <g transform="translate(88, 224) rotate(19) scale(0.82)">
              <use href="#dainty-daisy" fill="#F9CDD9" opacity="0.68" />
              <circle cx="0" cy="0" r="3.8" fill="#FFFDFB" stroke="#DFB468" strokeWidth="1.4" opacity="0.9" />
            </g>
            <g transform="translate(38, 276) rotate(26) scale(0.86)">
              <use href="#cute-heart" fill="none" stroke="#E49CB0" strokeWidth="1.8" opacity="0.7" />
            </g>
            <g transform="translate(142, 186) rotate(-21) scale(0.58)">
              <use href="#cute-heart" fill="#E6C27A" opacity="0.6" />
            </g>

            {/* 5. Center organic cluster: soft blossom, heart & little dots */}
            <g transform="translate(274, 212) rotate(-36) scale(1.18)">
              <use href="#cute-blossom" fill="#FDE0E9" stroke="#F4B6C7" strokeWidth="0.75" opacity="0.8" />
              <circle cx="0" cy="0" r="4.6" fill="#DFB468" opacity="0.82" />
            </g>
            <g transform="translate(216, 268) rotate(-12) scale(0.76)">
              <use href="#cute-heart" fill="#F3A6BC" opacity="0.66" />
            </g>
            <g transform="translate(332, 178) rotate(31) scale(0.62)">
              <use href="#cute-heart" fill="none" stroke="#D9B066" strokeWidth="2" opacity="0.7" />
            </g>
            <circle cx="242" cy="176" r="2.2" fill="#F2AFC2" opacity="0.65" />
            <circle cx="318" cy="246" r="2.8" fill="#E6C27A" opacity="0.55" />

            {/* 6. Mid-right band: dainty 4-petal bud + soft heart */}
            <g transform="translate(418, 256) rotate(-17) scale(1.06)">
              <use href="#dainty-daisy" fill="#FAD5E0" opacity="0.72" />
              <circle cx="0" cy="0" r="4.2" fill="#DFB468" opacity="0.82" />
            </g>
            <g transform="translate(364, 304) rotate(16) scale(0.84)">
              <use href="#cute-heart" fill="#FFE1EB" stroke="#E8A2B6" strokeWidth="1.2" opacity="0.82" />
            </g>
            <ellipse cx="478" cy="212" rx="3.5" ry="2" transform="rotate(-40 478 212)" fill="#E6C27A" opacity="0.55" />

            {/* 7. Lower-left band: charming cluster */}
            <g transform="translate(76, 386) rotate(33) scale(1.08)">
              <use href="#tiny-bud" fill="#FFE3EC" stroke="#F2B4C5" strokeWidth="0.85" opacity="0.8" />
              <circle cx="0" cy="0" r="3.6" fill="#E0B66A" opacity="0.85" />
            </g>
            <g transform="translate(156, 344) rotate(-25) scale(0.9)">
              <use href="#cute-heart" fill="#F7C2D1" opacity="0.68" />
            </g>
            <g transform="translate(128, 434) rotate(11) scale(0.64)">
              <use href="#cute-heart" fill="none" stroke="#D9B066" strokeWidth="2" opacity="0.72" />
            </g>
            <circle cx="44" cy="442" r="2.5" fill="#E89CB1" opacity="0.55" />

            {/* 8. Lower-center & bottom-right: natural rhythm */}
            <g transform="translate(262, 378) rotate(14) scale(0.92)">
              <use href="#cute-blossom" fill="#F7C7D5" opacity="0.68" />
              <circle cx="0" cy="0" r="4" fill="#FFFDFB" stroke="#DFB468" strokeWidth="1.4" opacity="0.9" />
            </g>
            <g transform="translate(314, 444) rotate(-19) scale(0.78)">
              <use href="#cute-heart" fill="#F4A8BD" opacity="0.65" />
            </g>
            <g transform="translate(206, 466) rotate(24) scale(0.84)">
              <use href="#tiny-bud" fill="#FAD7E2" opacity="0.72" />
              <circle cx="0" cy="0" r="3" fill="#DFB468" opacity="0.8" />
            </g>

            {/* 9. Bottom-right corner balance */}
            <g transform="translate(442, 408) rotate(-29) scale(1.12)">
              <use href="#cute-blossom" fill="#FFE6EE" stroke="#F2B5C7" strokeWidth="0.8" opacity="0.82" />
              <circle cx="0" cy="0" r="4.4" fill="#DFB468" opacity="0.85" />
            </g>
            <g transform="translate(392, 474) rotate(18) scale(0.7)">
              <use href="#cute-heart" fill="#E6C27A" opacity="0.58" />
            </g>
            <g transform="translate(490, 472) rotate(-12) scale(0.74)">
              <use href="#cute-heart" fill="none" stroke="#E59EB2" strokeWidth="1.8" opacity="0.7" />
            </g>
            <circle cx="484" cy="348" r="2.4" fill="#F2AFC2" opacity="0.6" />
            <circle cx="352" cy="390" r="2" fill="#E6C27A" opacity="0.6" />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#ulukah-floral-hearts)" />
      </svg>
    </div>
  );
};
