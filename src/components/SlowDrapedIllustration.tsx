import React from 'react';

const SlowDrapedIllustration: React.FC<{ expanded: boolean }> = ({ expanded }) => (
  <svg
    width={expanded ? '320' : '220'}
    height={expanded ? '420' : '300'}
    viewBox="0 0 320 420"
    xmlns="http://www.w3.org/2000/svg"
    style={{ transition: 'width 0.6s ease, height 0.6s ease', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.3))' }}
  >
    {/* Figure - slow drape, more elaborate, traditional */}
    {/* Head */}
    <ellipse cx="160" cy="46" rx="28" ry="32" fill="rgba(214,180,140,0.9)" />
    {/* Hair - open flowing */}
    <ellipse cx="160" cy="28" rx="30" ry="20" fill="rgba(45,25,15,0.9)" />
    <path d="M132 40 Q120 70 122 100 Q128 85 130 70" stroke="rgba(45,25,15,0.9)" strokeWidth="16" fill="none" strokeLinecap="round"/>
    <path d="M188 40 Q200 70 198 100 Q192 85 190 70" stroke="rgba(45,25,15,0.9)" strokeWidth="16" fill="none" strokeLinecap="round"/>
    {/* Maang tikka */}
    <line x1="160" y1="16" x2="160" y2="35" stroke="rgba(201,168,76,0.9)" strokeWidth="1.5"/>
    <circle cx="160" cy="38" r="5" fill="rgba(201,168,76,0.95)"/>
    <circle cx="160" cy="14" r="4" fill="rgba(201,168,76,0.9)"/>
    {/* Neck */}
    <rect x="152" y="74" width="16" height="20" rx="4" fill="rgba(214,180,140,0.9)"/>
    {/* Blouse - more ornate */}
    <path d="M118 92 Q160 85 202 92 L208 148 Q160 154 112 148 Z" fill="rgba(20,55,30,0.95)"/>
    {/* Blouse border */}
    <path d="M118 92 Q160 85 202 92" stroke="rgba(201,168,76,0.8)" strokeWidth="2.5" fill="none"/>
    <path d="M112 148 Q160 154 208 148" stroke="rgba(201,168,76,0.8)" strokeWidth="2.5" fill="none"/>
    {/* Blouse embroidery */}
    {[98, 108, 118, 128, 138].map((y, i) => (
      <path key={i} d={`M125 ${y} Q160 ${y-3} 195 ${y}`} stroke="rgba(201,168,76,0.25)" strokeWidth="1" fill="none"/>
    ))}
    {/* Main saree - traditional 9-yard style, more voluminous */}
    <path d="M112 148 Q98 185 95 250 Q92 310 98 385 Q130 400 160 400 Q190 400 222 385 Q228 310 225 250 Q222 185 208 148 Z"
      fill="rgba(30,66,40,0.9)"/>
    {/* Traditional pleats - front */}
    <path d="M148 165 Q145 230 146 300 Q147 350 149 390" stroke="rgba(201,168,76,0.4)" strokeWidth="2" fill="none"/>
    <path d="M155 163 Q152 228 153 298 Q154 348 156 388" stroke="rgba(201,168,76,0.35)" strokeWidth="2" fill="none"/>
    <path d="M162 163 Q159 228 160 298 Q161 348 163 388" stroke="rgba(201,168,76,0.35)" strokeWidth="2" fill="none"/>
    <path d="M169 165 Q166 230 167 300 Q168 350 170 390" stroke="rgba(201,168,76,0.3)" strokeWidth="2" fill="none"/>
    <path d="M176 168 Q173 232 174 302 Q175 352 177 390" stroke="rgba(201,168,76,0.25)" strokeWidth="2" fill="none"/>
    {/* Flowing pallu - elaborate */}
    <path d="M112 148 Q70 125 42 80 Q30 58 46 48 Q62 55 80 80 Q95 100 108 130 Q112 142 114 150"
      fill="rgba(30,66,40,0.9)"/>
    {/* Pallu cascade flowing back */}
    <path d="M46 50 Q30 80 38 120 Q45 145 65 160"
      stroke="rgba(30,66,40,0.7)" strokeWidth="18" fill="none" strokeLinecap="round"/>
    {/* Pallu gold border - intricate */}
    <path d="M42 80 Q70 125 112 148" stroke="rgba(201,168,76,0.9)" strokeWidth="3" fill="none"/>
    <path d="M44 72 Q72 118 114 142" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" fill="none" strokeDasharray="4,5"/>
    <path d="M47 88 Q74 130 115 152" stroke="rgba(201,168,76,0.3)" strokeWidth="1" fill="none" strokeDasharray="2,6"/>
    {/* Arms */}
    <path d="M118 96 Q96 125 90 165" stroke="rgba(214,180,140,0.9)" strokeWidth="15" fill="none" strokeLinecap="round"/>
    <path d="M202 96 Q224 125 230 165" stroke="rgba(214,180,140,0.9)" strokeWidth="15" fill="none" strokeLinecap="round"/>
    {/* Bangles - stacked */}
    {[155, 163, 171].map((y, i) => (
      <ellipse key={i} cx="91" cy={y} rx="10" ry="5.5"
        fill="none" stroke={i === 0 ? "rgba(201,168,76,0.9)" : i === 1 ? "rgba(180,140,60,0.7)" : "rgba(201,168,76,0.5)"}
        strokeWidth={i === 0 ? 2.5 : 2}/>
    ))}
    {/* Elaborate hem border */}
    <path d="M98 383 Q130 398 160 400 Q190 398 222 383" stroke="rgba(201,168,76,0.9)" strokeWidth="4" fill="none"/>
    <path d="M100 374 Q130 388 160 390 Q190 388 220 374" stroke="rgba(201,168,76,0.5)" strokeWidth="2" fill="none"/>
    <path d="M102 365 Q130 378 160 380 Q190 378 218 365" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5" fill="none" strokeDasharray="5,4"/>
    {/* Necklace - elaborate */}
    <path d="M136 92 Q160 108 184 92" stroke="rgba(201,168,76,0.9)" strokeWidth="2.5" fill="none"/>
    <path d="M142 98 Q160 112 178 98" stroke="rgba(201,168,76,0.7)" strokeWidth="1.5" fill="none"/>
    {[160, 150, 170, 142, 178].map((x, i) => (
      <circle key={i} cx={x} cy={i === 0 ? 114 : i <= 2 ? 106 : 100}
        r={i === 0 ? 5 : 3} fill="rgba(201,168,76,0.9)"/>
    ))}
    {/* Earrings */}
    <line x1="132" y1="62" x2="132" y2="78" stroke="rgba(201,168,76,0.8)" strokeWidth="1.5"/>
    <circle cx="132" cy="80" r="5" fill="rgba(201,168,76,0.85)"/>
    <line x1="188" y1="62" x2="188" y2="78" stroke="rgba(201,168,76,0.8)" strokeWidth="1.5"/>
    <circle cx="188" cy="80" r="5" fill="rgba(201,168,76,0.85)"/>
    {/* "9 yards" badge */}
    <circle cx="270" cy="80" r="32" fill="rgba(201,168,76,0.12)" stroke="rgba(201,168,76,0.6)" strokeWidth="1.5"/>
    <text x="270" y="72" textAnchor="middle" fill="rgba(201,168,76,0.95)" fontSize="14" fontWeight="600" fontFamily="serif">9-Yard</text>
    <text x="270" y="88" textAnchor="middle" fill="rgba(201,168,76,0.75)" fontSize="9" letterSpacing="1" fontFamily="sans-serif">HERITAGE</text>
    <text x="270" y="100" textAnchor="middle" fill="rgba(201,168,76,0.6)" fontSize="8" letterSpacing="0.5" fontFamily="sans-serif">DRAPE</text>
  </svg>
);

export default SlowDrapedIllustration;
