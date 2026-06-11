import React from 'react';

const Divider: React.FC<{ visible: boolean }> = ({ visible }) => (
  <div style={{
    position: 'relative',
    width: visible ? '60px' : '0px',
    flexShrink: 0,
    overflow: 'hidden',
    transition: 'width 0.65s cubic-bezier(0.77, 0, 0.18, 1), opacity 0.4s',
    opacity: visible ? 1 : 0,
    zIndex: 10,
  }}>
    <svg
      width="60"
      height="100%"
      style={{ position: 'absolute', top: 0, left: 0, width: '60px', height: '100%' }}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="divGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(201,168,76,0)" />
          <stop offset="20%" stopColor="rgba(201,168,76,0.55)" />
          <stop offset="80%" stopColor="rgba(201,168,76,0.55)" />
          <stop offset="100%" stopColor="rgba(201,168,76,0)" />
        </linearGradient>
      </defs>
      {/* Slanted line from top-right to bottom-left — right-leaning diagonal */}
      <line
        x1="45" y1="0%"
        x2="15" y2="100%"
        stroke="url(#divGrad)"
        strokeWidth="1"
      />
      {/* Diamond ornaments along the slant */}
      {[20, 38, 56, 74].map((pct, i) => {
        const x = 45 - (30 * pct / 100);
        return (
          <g key={i} transform={`translate(${x}, ${pct}%) rotate(45)`}>
            <rect x="-4" y="-4" width="8" height="8"
              fill="none" stroke="rgba(201,168,76,0.6)" strokeWidth="0.8" />
          </g>
        );
      })}
    </svg>
  </div>
);

export default Divider;
