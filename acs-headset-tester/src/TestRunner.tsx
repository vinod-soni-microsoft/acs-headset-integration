import React, { useState, useImperativeHandle, forwardRef } from 'react';

interface TestRunnerProps {
  onRunTest: (test: string) => void;
}

export interface TestRunnerRef {
  resetTest: () => void;
}

const tests = [
  { id: 'answer', label: 'Answer Call (Headset Button)' },
  { id: 'end', label: 'End Call (Headset Button)' },
  { id: 'mute', label: 'Mute/Unmute (Headset Button)' }
];

const TestRunner = forwardRef<TestRunnerRef, TestRunnerProps>(({ onRunTest }, ref) => {
  const [running, setRunning] = useState('');

  useImperativeHandle(ref, () => ({
    resetTest: () => setRunning('')
  }));

  const runTest = (id: string) => {
    setRunning(id);
    onRunTest(id);
  };

  return (
    <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #dee2e6' }}>
      <h3 style={{ marginTop: 0 }}>🧪 Headset Button Tests</h3>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '16px' }}>
        Click a button below, then press the corresponding button on your Poly headset. 
        The button will stay active until you press your headset button.
      </p>
      {running && (
        <div style={{ background: '#fff3cd', padding: '10px', borderRadius: '4px', marginBottom: '12px', fontSize: '14px', border: '1px solid #ffc107' }}>
          ⏳ <strong>Waiting for headset button press...</strong> Press the button on your physical headset now.
        </div>
      )}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {tests.map(t => (
          <button 
            key={t.id} 
            onClick={() => runTest(t.id)} 
            disabled={!!running}
            style={{
              padding: '12px 20px',
              fontSize: '15px',
              background: running === t.id ? '#0078d4' : '#ffffff',
              color: running === t.id ? 'white' : '#0078d4',
              border: '2px solid #0078d4',
              borderRadius: '4px',
              cursor: running ? 'not-allowed' : 'pointer',
              fontWeight: '500'
            }}
          >
            {t.label} {running === t.id ? '⏳ Waiting...' : ''}
          </button>
        ))}
      </div>
    </div>
  );
});

TestRunner.displayName = 'TestRunner';

export default TestRunner;
