import React, { useState } from 'react';
import './index.css';
import Header from './components/Header';
import Panel, { PanelSide } from './components/Panel';
import Divider from './components/Divider';

const App: React.FC = () => {
  const [activePanel, setActivePanel] = useState<PanelSide>(null);
  const expand = (side: 'pre' | 'slow') => setActivePanel(side);
  const collapse = () => setActivePanel(null);

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', background: '#0f1e12', overflow: 'hidden' }}>
      <Header />

      <div style={{
        position: 'fixed', top: '64px', left: 0, right: 0, zIndex: 90,
        background: '#c9a84c', height: '32px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: '11px', letterSpacing: '2.5px', textTransform: 'uppercase', color: '#254f30' }}>
          ✦ &nbsp; First drape, first deal &nbsp;—&nbsp; Code <strong>WELCOME10</strong> = 10% off &nbsp; ✦
        </span>
      </div>

      <div style={{ display: 'flex', flex: 1, marginTop: '96px', overflow: 'hidden' }}>
        <Panel
          side="pre"
          activePanel={activePanel}
          onExpand={expand}
          onCollapse={collapse}
          bgFrom="#254f30"
          bgTo="#162e1c"
          accentColor="#c9a84c"
          label="Ready to Wear"
          title="Pre-Draped Sarees"
          subtitle="Elegance in One Minute"
          tagline="Perfectly pleated, pinned and ready — slip into grace in under sixty seconds."
          tags={['Wedding', 'Reception', 'Festive Edit', 'Glitter & Sparkle', 'Designer', 'Bridesmaid']}
          ctaLabel="Explore Collection"
        />

        <Divider visible={activePanel === null} />

        <Panel
          side="slow"
          activePanel={activePanel}
          onExpand={expand}
          onCollapse={collapse}
          bgFrom="#1c3d26"
          bgTo="#0d2014"
          accentColor="#c9a84c"
          label="Heritage Draping"
          title="The Slow Drape"
          subtitle="Timeless Traditional Craft"
          tagline="Nine yards of heritage — for those who treasure the ancient ritual of draping."
          tags={['Silk', 'Organza', 'Crepe', 'Georgette', 'Bandhini', 'Handwoven']}
          ctaLabel="Discover the Art"
        />
      </div>

      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: '36px',
        background: 'rgba(10,20,12,0.97)',
        borderTop: '1px solid rgba(201,168,76,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '40px',
        zIndex: 50,
        opacity: activePanel ? 0 : 1,
        transition: 'opacity 0.3s',
      }}>
        {['Free Shipping Worldwide', 'Easy Returns', 'Ships in 3–5 Days', 'Secure Checkout'].map(item => (
          <span key={item} style={{
            fontFamily: "'Jost', sans-serif", fontWeight: 300,
            fontSize: '9.5px', letterSpacing: '2px', textTransform: 'uppercase',
            color: 'rgba(201,168,76,0.45)',
          }}>✦ {item}</span>
        ))}
      </div>

      <div style={{
        position: 'fixed', bottom: '50px', left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 50,
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '13px', fontStyle: 'italic',
        color: 'rgba(201,168,76,0.35)',
        letterSpacing: '1px',
        opacity: activePanel ? 0 : 1,
        transition: 'opacity 0.4s',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}>
        Click a panel to explore
      </div>
    </div>
  );
};

export default App;
