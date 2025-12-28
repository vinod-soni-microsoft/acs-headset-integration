import React, { useEffect, useState } from 'react';

interface PolySpokesPanelProps {
  onSpokesEvent: (event: string) => void;
}

const PolySpokesPanel: React.FC<PolySpokesPanelProps> = ({ onSpokesEvent }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!isEnabled) return;
    
    const pollSpokes = async () => {
      try {
        const res = await fetch('/api/poly-spokes', { 
          method: 'POST', 
          headers: { 'Content-Type': 'application/json' }, 
          body: JSON.stringify({ action: 'poll' }) 
        });
        const data = await res.json();
        onSpokesEvent('Poly Spokes: ' + JSON.stringify(data));
        setHasError(false);
      } catch (e: any) {
        if (!hasError) {
          onSpokesEvent('Poly Spokes: Server not available. Start the server if needed.');
          setHasError(true);
        }
      }
    };
    
    const interval = setInterval(pollSpokes, 5000);
    return () => clearInterval(interval);
  }, [isEnabled, hasError, onSpokesEvent]);

  return (
    <div>
      <strong>Poly Spokes REST Integration</strong>
      <div style={{ fontSize: '0.9em', marginTop: '8px', marginBottom: '12px', color: '#666' }}>
        (Optional: Requires Poly Hub software running)
      </div>
      <button 
        onClick={() => setIsEnabled(!isEnabled)}
        style={{
          padding: '8px 16px',
          background: isEnabled ? '#d13438' : '#0078d4',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {isEnabled ? 'Disable Poly Spokes' : 'Enable Poly Spokes'}
      </button>
    </div>
  );
};

export default PolySpokesPanel;
