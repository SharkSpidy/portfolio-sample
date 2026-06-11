import React from 'react';

const Header: React.FC = () => (
  <header style={{
    position: 'fixed',
    top: 0, left: 0, right: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 40px',
    height: '64px',
    background: 'rgba(37,79,48,0.97)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(201,168,76,0.18)',
  }}>
    <nav style={{ display: 'flex', gap: '32px' }}>
      {['Sarees', 'Collections', 'Our Story'].map(item => (
        <span key={item} style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: '12px',
          letterSpacing: '2.5px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.65)',
          cursor: 'pointer',
          transition: 'color 0.25s',
        }}
          onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
        >{item}</span>
      ))}
    </nav>

    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '20px',
        fontWeight: 500,
        color: '#fff',
        letterSpacing: '1px',
        lineHeight: 1,
      }}>Drape in a Minute</div>
      <div style={{
        fontFamily: "'Jost', sans-serif",
        fontWeight: 200,
        fontSize: '9px',
        letterSpacing: '4px',
        textTransform: 'uppercase',
        color: '#c9a84c',
        marginTop: '3px',
      }}>Sarees · Est. 2016</div>
    </div>

    <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
      {['FAQ', 'Blog'].map(item => (
        <span key={item} style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: '12px',
          letterSpacing: '2.5px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.65)',
          cursor: 'pointer',
          transition: 'color 0.25s',
        }}
          onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
        >{item}</span>
      ))}
      <span style={{
        fontFamily: "'Jost', sans-serif",
        fontWeight: 400,
        fontSize: '11px',
        letterSpacing: '1.5px',
        color: '#254f30',
        background: '#c9a84c',
        padding: '6px 16px',
        borderRadius: '1px',
        cursor: 'pointer',
        textTransform: 'uppercase',
      }}>Shop Now</span>
    </nav>
  </header>
);

export default Header;
