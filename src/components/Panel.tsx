import React from 'react';

export type PanelSide = 'pre' | 'slow' | null;

interface PanelProps {
  side: 'pre' | 'slow';
  activePanel: PanelSide;
  onExpand: (side: 'pre' | 'slow') => void;
  onCollapse: () => void;
  bgFrom: string;
  bgTo: string;
  label: string;
  title: string;
  subtitle: string;
  tagline: string;
  tags: string[];
  ctaLabel: string;
  accentColor: string;
}

const Panel: React.FC<PanelProps> = ({
  side, activePanel, onExpand, onCollapse,
  bgFrom, bgTo,
  label, title, subtitle, tagline, tags, ctaLabel,
}) => {
  const isExpanded = activePanel === side;
  const isCollapsed = activePanel !== null && activePanel !== side;
  const isIdle = activePanel === null;

  return (
    <div
      onClick={() => { if (!isExpanded) onExpand(side); }}
      style={{
        position: 'relative',
        flex: isExpanded ? 4 : isCollapsed ? 0.22 : 1,
        overflow: 'hidden',
        cursor: isExpanded ? 'default' : 'pointer',
        transition: 'flex 0.65s cubic-bezier(0.77, 0, 0.18, 1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(160deg, ${bgFrom} 0%, ${bgTo} 100%)`,
      }}
    >
      {/* Subtle fabric weave texture */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: `
          repeating-linear-gradient(
            45deg,
            rgba(201,168,76,0.03) 0px,
            rgba(201,168,76,0.03) 1px,
            transparent 1px,
            transparent 12px
          ),
          repeating-linear-gradient(
            -45deg,
            rgba(201,168,76,0.03) 0px,
            rgba(201,168,76,0.03) 1px,
            transparent 1px,
            transparent 12px
          )
        `,
      }} />

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)',
      }} />

      {/* Top gold border accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px', zIndex: 3,
        background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.7), transparent)',
        opacity: isExpanded ? 1 : 0,
        transition: 'opacity 0.5s 0.3s',
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', zIndex: 3,
        background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.7), transparent)',
        opacity: isExpanded ? 1 : 0,
        transition: 'opacity 0.5s 0.3s',
      }} />

      {/* Collapsed rotated label */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%) rotate(-90deg)',
        whiteSpace: 'nowrap',
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: 'italic',
        fontSize: '13px',
        letterSpacing: '3px',
        color: 'rgba(255,255,255,0.4)',
        zIndex: 5,
        opacity: isCollapsed ? 1 : 0,
        transition: 'opacity 0.3s',
        pointerEvents: 'none',
      }}>{title}</div>

      {/* Main content */}
      <div style={{
        position: 'relative', zIndex: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 48px',
        opacity: isCollapsed ? 0 : 1,
        transition: 'opacity 0.35s',
        maxWidth: '680px',
      }}>

        {/* Top ornament */}
        <svg width="140" height="24" viewBox="0 0 140 24" style={{ marginBottom: '28px', opacity: isExpanded ? 0.9 : 0.5, transition: 'opacity 0.4s' }}>
          <line x1="0" y1="12" x2="54" y2="12" stroke="rgba(201,168,76,0.5)" strokeWidth="0.7"/>
          <path d="M58,12 L62,7 L66,12 L62,17 Z" fill="none" stroke="rgba(201,168,76,0.75)" strokeWidth="0.8"/>
          <circle cx="70" cy="12" r="3.5" fill="none" stroke="rgba(201,168,76,0.9)" strokeWidth="1"/>
          <path d="M74,12 L78,7 L82,12 L78,17 Z" fill="none" stroke="rgba(201,168,76,0.75)" strokeWidth="0.8"/>
          <line x1="86" y1="12" x2="140" y2="12" stroke="rgba(201,168,76,0.5)" strokeWidth="0.7"/>
        </svg>

        {/* Label */}
        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 200,
          fontSize: '10px',
          letterSpacing: '5px',
          textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.75)',
          marginBottom: '14px',
        }}>{label}</div>

        {/* Title */}
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: isExpanded ? '68px' : '42px',
          fontWeight: 400,
          fontStyle: 'italic',
          color: '#fff',
          lineHeight: 1.05,
          transition: 'font-size 0.5s',
          textShadow: '0 2px 30px rgba(0,0,0,0.5)',
          letterSpacing: '-0.5px',
        }}>{title}</div>

        {/* Subtitle */}
        <div style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: isExpanded ? '13px' : '11px',
          letterSpacing: '3.5px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.5)',
          marginTop: '14px',
          transition: 'font-size 0.4s',
        }}>{subtitle}</div>

        {/* Divider rule */}
        <div style={{
          width: isExpanded ? '80px' : '40px',
          height: '1px',
          background: 'rgba(201,168,76,0.4)',
          margin: '28px auto',
          transition: 'width 0.5s 0.1s',
        }} />

        {/* Tagline */}
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '18px',
          fontStyle: 'italic',
          color: 'rgba(255,255,255,0.62)',
          lineHeight: 1.7,
          maxWidth: '440px',
          opacity: isExpanded ? 1 : isIdle ? 0.7 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(6px)',
          transition: 'opacity 0.4s 0.25s, transform 0.4s 0.25s',
        }}>{tagline}</div>

        {/* Tags */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '8px',
          justifyContent: 'center',
          marginTop: '28px',
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.4s 0.35s, transform 0.4s 0.35s',
        }}>
          {tags.map(tag => (
            <span key={tag} style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '9px',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              color: 'rgba(201,168,76,0.75)',
              border: '1px solid rgba(201,168,76,0.28)',
              padding: '5px 14px',
              borderRadius: '0',
              cursor: 'pointer',
              transition: 'border-color 0.2s, color 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.7)'; e.currentTarget.style.color = '#c9a84c'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.28)'; e.currentTarget.style.color = 'rgba(201,168,76,0.75)'; }}
            >{tag}</span>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          marginTop: '36px',
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.4s 0.45s, transform 0.4s 0.45s',
        }}>
          <button
            onClick={e => e.stopPropagation()}
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 400,
              fontSize: '10px',
              letterSpacing: '3.5px',
              textTransform: 'uppercase',
              color: '#254f30',
              background: '#c9a84c',
              border: 'none',
              padding: '16px 48px',
              cursor: 'pointer',
              borderRadius: '0',
              transition: 'background 0.2s, letter-spacing 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#e8d5a3'; e.currentTarget.style.letterSpacing = '4.5px'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#c9a84c'; e.currentTarget.style.letterSpacing = '3.5px'; }}
          >{ctaLabel}</button>
        </div>

        {/* Bottom ornament */}
        <svg width="140" height="24" viewBox="0 0 140 24" style={{ marginTop: '32px', opacity: isExpanded ? 0.5 : 0, transition: 'opacity 0.4s 0.3s' }}>
          <line x1="0" y1="12" x2="54" y2="12" stroke="rgba(201,168,76,0.4)" strokeWidth="0.7"/>
          <path d="M58,12 L62,7 L66,12 L62,17 Z" fill="none" stroke="rgba(201,168,76,0.55)" strokeWidth="0.8"/>
          <circle cx="70" cy="12" r="3.5" fill="none" stroke="rgba(201,168,76,0.7)" strokeWidth="1"/>
          <path d="M74,12 L78,7 L82,12 L78,17 Z" fill="none" stroke="rgba(201,168,76,0.55)" strokeWidth="0.8"/>
          <line x1="86" y1="12" x2="140" y2="12" stroke="rgba(201,168,76,0.4)" strokeWidth="0.7"/>
        </svg>
      </div>

      {/* Close button */}
      <button
        onClick={e => { e.stopPropagation(); onCollapse(); }}
        style={{
          position: 'absolute', top: '22px', right: '22px',
          zIndex: 10,
          width: '38px', height: '38px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.18)',
          color: 'rgba(255,255,255,0.7)',
          fontSize: '15px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          opacity: isExpanded ? 1 : 0,
          pointerEvents: isExpanded ? 'auto' : 'none',
          transition: 'opacity 0.3s 0.25s, background 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.18)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
      >✕</button>
    </div>
  );
};

export default Panel;
