import React from 'react';

interface LogPanelProps {
  logs: string[];
}

const LogPanel: React.FC<LogPanelProps> = ({ logs }) => (
  <div style={{ background: '#222', color: '#fff', padding: 8, height: 150, overflowY: 'auto', fontSize: 12 }}>
    <strong>Event Log</strong>
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {logs.map((log, i) => (
        <li key={i}>{log}</li>
      ))}
    </ul>
  </div>
);

export default LogPanel;
