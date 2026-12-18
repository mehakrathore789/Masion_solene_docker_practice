import React from 'react';

/**
 * Architectural studio illustration & living flame renderer for candles,
 * apothecary glass jars, fluted beeswax pillars, reed diffusers, room mists,
 * and brass ritual kits. Supports dynamic vessel glaze, wax hue, monogram,
 * and wick styles for both catalog cards and the Custom Candle Studio.
 */
export default function CandleArtwork({
  shape = 'ceramic-jar',
  vesselColor = '#E8E0D5',
  waxColor = '#F3EAD8',
  accentColor = '#B86B35',
  lit = true,
  wickType = 'cotton',
  monogram = '',
  labelTitle = 'MAISON SOLÈNE',
  labelSub = 'BOTANICAL WAX',
  className = '',
  size = 'md',
}) {
  const heightClass =
    size === 'sm' ? 'h-24 w-24' : size === 'lg' ? 'h-80 w-full' : 'h-60 w-full';

  const isDarkVessel =
    vesselColor.toLowerCase() === '#26211e' ||
    vesselColor.toLowerCase() === '#2e2825' ||
    vesselColor.toLowerCase() === '#4a3f35' ||
    vesselColor.toLowerCase() === '#5b3e2b';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden select-none ${heightClass} ${className}`}
    >
      {/* Subtle architectural plinth shadow */}
      <div
        className="absolute bottom-4 h-4 w-36 rounded-full blur-md opacity-25 transition-all duration-500"
        style={{ backgroundColor: '#1F1A17' }}
      />

      {/* Ambient warm flame halo when lit */}
      {lit && shape !== 'diffuser' && shape !== 'mist' && shape !== 'care-kit' && (
        <div
          className="animate-aura pointer-events-none absolute top-6 h-24 w-24 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(240,168,78,0.55) 0%, rgba(184,107,53,0.12) 60%, transparent 100%)',
          }}
        />
      )}

      <svg
        viewBox="0 0 220 240"
        className="relative z-10 h-full w-full max-w-[220px] drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${shape}-${vesselColor.replace('#', '')}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="35%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#B86B35" />
            <stop offset="45%" stopColor="#F5A642" />
            <stop offset="100%" stopColor="#FFF5D6" />
          </linearGradient>
        </defs>

        {/* SHAPE: CERAMIC JAR OR AMBER GLASS */}
        {(shape === 'ceramic-jar' || shape === 'amber-glass') && (
          <g>
            {/* Flame */}
            {lit && (
              <g className="animate-flame">
                <path
                  d="M110 38 C117 50 119 60 110 66 C101 60 103 50 110 38 Z"
                  fill="url(#flameGrad)"
                />
                <ellipse cx="110" cy="60" rx="2.8" ry="5" fill="#FFFDF5" opacity="0.9" />
              </g>
            )}

            {/* Wick */}
            {wickType === 'cedar' ? (
              <rect x="105" y="64" width="10" height="10" rx="1" fill="#5A3A24" />
            ) : (
              <line
                x1="110"
                y1="62"
                x2="110"
                y2="75"
                stroke="#2C221E"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            )}

            {/* Vessel Back Rim / Wax Surface */}
            <ellipse cx="110" cy="78" rx="54" ry="12" fill={vesselColor} />
            <ellipse cx="110" cy="80" rx="49" ry="9.5" fill={waxColor} />
            {lit && (
              <ellipse
                cx="110"
                cy="80"
                rx="30"
                ry="5"
                fill="#F5C378"
                opacity="0.32"
              />
            )}

            {/* Vessel Body */}
            <path
              d="M56 78 L56 190 C56 202 164 202 164 190 L164 78 C164 89 56 89 56 78 Z"
              fill={vesselColor}
            />
            <path
              d="M56 78 L56 190 C56 202 164 202 164 190 L164 78 C164 89 56 89 56 78 Z"
              fill={`url(#grad-${shape}-${vesselColor.replace('#', '')})`}
            />

            {/* Amber Glass Specular Reflection */}
            {shape === 'amber-glass' && (
              <path
                d="M66 90 L66 184"
                stroke="#FFF5E4"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.28"
              />
            )}

            {/* Cotton Paper Apothecary Label */}
            <rect
              x="71"
              y="112"
              width="78"
              height="60"
              rx="2"
              fill="#FAF7F2"
              stroke={isDarkVessel ? '#D8C7B4' : '#DDD2C2'}
              strokeWidth="0.8"
            />
            <rect
              x="75"
              y="116"
              width="70"
              height="52"
              rx="1"
              fill="none"
              stroke="#C7B9A8"
              strokeWidth="0.6"
            />
            {monogram ? (
              <text
                x="110"
                y="134"
                textAnchor="middle"
                fill="#B86B35"
                fontSize="11"
                fontFamily="Cormorant Garamond, serif"
                fontWeight="600"
                letterSpacing="2"
              >
                {monogram.toUpperCase()}
              </text>
            ) : (
              <circle cx="110" cy="128" r="3" fill={accentColor} opacity="0.85" />
            )}
            <text
              x="110"
              y="146"
              textAnchor="middle"
              fill="#1F1A17"
              fontSize="7.2"
              fontFamily="Cormorant Garamond, serif"
              fontWeight="600"
              letterSpacing="1.4"
            >
              {labelTitle.slice(0, 16)}
            </text>
            <text
              x="110"
              y="157"
              textAnchor="middle"
              fill="#7A6D61"
              fontSize="5.2"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.8"
            >
              {labelSub.slice(0, 18)}
            </text>
          </g>
        )}

        {/* SHAPE: SCULPTURAL FLUTED PILLAR DUO */}
        {(shape === 'pillar-duo' || shape === 'ribbed-pillar') && (
          <g>
            {/* Tall Pillar */}
            {lit && (
              <g className="animate-flame">
                <path
                  d="M90 36 C96 47 97 56 90 61 C83 56 84 47 90 36 Z"
                  fill="url(#flameGrad)"
                />
              </g>
            )}
            <line x1="90" y1="59" x2="90" y2="70" stroke="#2C221E" strokeWidth="2" />
            <rect x="65" y="70" width="50" height="128" rx="8" fill={waxColor} />
            {[73, 81, 89, 97, 105].map((x) => (
              <line
                key={x}
                x1={x}
                y1="74"
                x2={x}
                y2="195"
                stroke="#000000"
                strokeOpacity="0.08"
                strokeWidth="2"
              />
            ))}

            {/* Companion shorter pillar */}
            {shape === 'pillar-duo' && (
              <g>
                <line x1="142" y1="92" x2="142" y2="104" stroke="#2C221E" strokeWidth="2" />
                <rect x="120" y="104" width="44" height="94" rx="7" fill="#FAF2E1" stroke="#E4D6BE" strokeWidth="1" />
                {[127, 134, 141, 148, 155].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="108"
                    x2={x}
                    y2="195"
                    stroke="#000000"
                    strokeOpacity="0.06"
                    strokeWidth="2"
                  />
                ))}
              </g>
            )}
          </g>
        )}

        {/* SHAPE: REED DIFFUSER */}
        {shape === 'diffuser' && (
          <g>
            {/* Rattan reeds */}
            <line x1="106" y1="95" x2="72" y2="26" stroke="#2D2520" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="108" y1="95" x2="92" y2="20" stroke="#3D322B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="110" y1="95" x2="112" y2="18" stroke="#261F1B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="112" y1="95" x2="132" y2="22" stroke="#3D322B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="114" y1="95" x2="152" y2="30" stroke="#2D2520" strokeWidth="2.5" strokeLinecap="round" />

            {/* Collar & Neck */}
            <rect x="97" y="84" width="26" height="14" rx="2" fill="#1F1A17" />
            <path d="M95 98 L125 98 L148 122 L148 194 C148 201 72 201 72 194 L72 122 Z" fill={vesselColor} />
            <rect x="82" y="132" width="56" height="44" rx="2" fill="#FAF7F2" />
            <text x="110" y="152" textAnchor="middle" fill="#1F1A17" fontSize="6.8" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="1.2">
              DIFFUSER
            </text>
            <text x="110" y="163" textAnchor="middle" fill="#7A6D61" fontSize="5" fontFamily="JetBrains Mono, monospace">
              200 ML · BOTANICAL
            </text>
          </g>
        )}

        {/* SHAPE: ROOM MIST */}
        {shape === 'mist' && (
          <g>
            <rect x="102" y="54" width="16" height="16" rx="2" fill="#1F1A17" />
            <rect x="115" y="58" width="10" height="5" rx="1" fill="#4A3F35" />
            <rect x="96" y="70" width="28" height="14" rx="2" fill="#2B231E" />
            <path d="M96 84 L124 84 L142 104 L142 194 C142 201 78 201 78 194 L78 104 Z" fill={vesselColor} />
            <rect x="84" y="118" width="52" height="56" rx="2" fill="#FAF7F2" />
            <text x="110" y="142" textAnchor="middle" fill="#1F1A17" fontSize="7" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="1.2">
              ROOM MIST
            </text>
            <text x="110" y="154" textAnchor="middle" fill="#5E6B58" fontSize="5.2" fontFamily="JetBrains Mono, monospace">
              120 ML SPRAY
            </text>
          </g>
        )}

        {/* SHAPE: BRASS CARE KIT */}
        {shape === 'care-kit' && (
          <g>
            {/* Brass oval tray */}
            <ellipse cx="110" cy="184" rx="74" ry="16" fill="#C5A059" />
            <ellipse cx="110" cy="182" rx="68" ry="12" fill="#DFBE7B" />
            {/* Bell Snuffer */}
            <line x1="78" y1="68" x2="122" y2="156" stroke="#B68E45" strokeWidth="4" strokeLinecap="round" />
            <path d="M62 84 L82 62 L92 80 Z" fill="#C5A059" />
            {/* Wick Trimmer */}
            <line x1="146" y1="74" x2="112" y2="168" stroke="#8F6D30" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="150" cy="70" r="9" fill="none" stroke="#B68E45" strokeWidth="3" />
            <circle cx="136" cy="64" r="9" fill="none" stroke="#B68E45" strokeWidth="3" />
          </g>
        )}

        {/* SHAPE: DISCOVERY TRIO */}
        {shape === 'trio-set' && (
          <g>
            {/* Keepsake Box Base */}
            <rect x="34" y="138" width="152" height="60" rx="4" fill="#EFE6D8" stroke="#D5C6B2" strokeWidth="1.2" />
            {/* Three Mini Vessels */}
            {[
              { x: 46, color: '#E8E0D5' },
              { x: 92, color: '#5E6B58' },
              { x: 138, color: '#B86B35' },
            ].map((item, idx) => (
              <g key={idx}>
                <rect x={item.x} y="96" width="36" height="58" rx="4" fill={item.color} />
                <ellipse cx={item.x + 18} cy="96" rx="18" ry="4.5" fill="#F6EFE2" />
                <line x1={item.x + 18} y1="88" x2={item.x + 18} y2="96" stroke="#2C221E" strokeWidth="1.5" />
                <rect x={item.x + 6} y="114" width="24" height="22" rx="1" fill="#FAF7F2" opacity="0.92" />
              </g>
            ))}
            <text x="110" y="174" textAnchor="middle" fill="#4A3F35" fontSize="8" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="2">
              DISCOVERY TRIO
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
