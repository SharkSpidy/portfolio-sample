import React from 'react';

const PreDrapedIllustration: React.FC<{ expanded: boolean }> = ({ expanded }) => (
  <svg
    width={expanded ? '320' : '220'}
    height={expanded ? '420' : '300'}
    viewBox="0 0 320 420"
    xmlns="http://www.w3.org/2000/svg"
    style={{ transition: 'width 0.6s ease, height 0.6s ease', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.3))' }}
  >
    {/* Figure silhouette - pre-draped elegant saree */}
    {/* Head */}
    <ellipse cx="160" cy="46" rx="28" ry="32" fill="rgba(214,180,140,0.9)" />
    {/* Hair */}
    <ellipse cx="160" cy="30" rx="28" ry="18" fill="rgba(60,35,20,0.85)" />
    <path d="M132 38 Q125 55 128 70" stroke="rgba(60,35,20,0.85)" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <path d="M188 38 Q195 55 192 70" stroke="rgba(60,35,20,0.85)" strokeWidth="5" fill="none" strokeLinecap="round"/>
    {/* Bun */}
    <circle cx="160" cy="18" r="12" fill="rgba(60,35,20,0.85)"/>
    {/* Neck */}
    <rect x="152" y="74" width="16" height="20" rx="4" fill="rgba(214,180,140,0.9)"/>
    {/* Body - blouse */}
    <path d="M120 92 Q160 86 200 92 L205 145 Q160 150 115 145 Z" fill="rgba(37,79,48,0.95)"/>
    {/* Blouse embroidery lines */}
    <path d="M130 100 Q160 96 190 100" stroke="rgba(201,168,76,0.6)" strokeWidth="1.5" fill="none"/>
    <path d="M128 110 Q160 106 192 110" stroke="rgba(201,168,76,0.4)" strokeWidth="1" fill="none"/>
    {/* Saree drape - main body */}
    <path d="M115 145 Q105 200 108 280 Q110 340 118 390 Q160 400 202 390 Q210 340 212 280 Q215 200 205 145 Z"
      fill="rgba(37,79,48,0.88)"/>
    {/* Saree pleats */}
    <path d="M138 160 Q136 220 138 290 Q140 340 142 380" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5" fill="none"/>
    <path d="M152 158 Q150 218 152 288 Q154 338 156 378" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5" fill="none"/>
    <path d="M166 158 Q164 218 166 288 Q168 338 170 378" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5" fill="none"/>
    <path d="M180 160 Q178 220 180 290 Q182 340 184 380" stroke="rgba(201,168,76,0.25)" strokeWidth="1.5" fill="none"/>
    {/* Pallu drape over shoulder */}
    <path d="M115 145 Q80 130 60 100 Q55 88 68 80 Q82 88 100 108 Q112 125 118 140"
      fill="rgba(37,79,48,0.92)"/>
    {/* Pallu border */}
    <path d="M60 100 Q80 130 115 145" stroke="rgba(201,168,76,0.7)" strokeWidth="2" fill="none"/>
    {/* Pallu embroidery */}
    <path d="M65 95 Q85 125 110 140" stroke="rgba(201,168,76,0.4)" strokeWidth="1" fill="none" strokeDasharray="3,4"/>
    {/* Arms */}
    <path d="M120 95 Q100 120 95 155" stroke="rgba(214,180,140,0.9)" strokeWidth="14" fill="none" strokeLinecap="round"/>
    <path d="M200 95 Q220 120 225 155" stroke="rgba(214,180,140,0.9)" strokeWidth="14" fill="none" strokeLinecap="round"/>
    {/* Bangles */}
    <ellipse cx="96" cy="152" rx="9" ry="5" fill="none" stroke="rgba(201,168,76,0.8)" strokeWidth="2.5"/>
    <ellipse cx="96" cy="145" rx="9" ry="5" fill="none" stroke="rgba(201,168,76,0.6)" strokeWidth="2"/>
    {/* Border at hem */}
    <path d="M118 388 Q160 398 202 388" stroke="rgba(201,168,76,0.7)" strokeWidth="3" fill="none"/>
    <path d="M119 380 Q160 390 201 380" stroke="rgba(201,168,76,0.4)" strokeWidth="1.5" fill="none"/>
    {/* Necklace */}
    <path d="M140 92 Q160 104 180 92" stroke="rgba(201,168,76,0.9)" strokeWidth="2" fill="none"/>
    <circle cx="160" cy="106" r="4" fill="rgba(201,168,76,0.9)"/>
    <circle cx="148" cy="100" r="2.5" fill="rgba(201,168,76,0.7)"/>
    <circle cx="172" cy="100" r="2.5" fill="rgba(201,168,76,0.7)"/>
    {/* "1 min" badge */}
    <circle cx="270" cy="80" r="32" fill="rgba(201,168,76,0.95)"/>
    <text x="270" y="72" textAnchor="middle" fill="#254f30" fontSize="22" fontWeight="700" fontFamily="serif">1</text>
    <text x="270" y="88" textAnchor="middle" fill="#254f30" fontSize="9" letterSpacing="1" fontFamily="sans-serif">MINUTE</text>
    <text x="270" y="100" textAnchor="middle" fill="#254f30" fontSize="8" letterSpacing="0.5" fontFamily="sans-serif">DRAPE</text>
  </svg>
);

export default PreDrapedIllustration;
