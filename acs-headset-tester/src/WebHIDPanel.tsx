import React, { useState, useRef } from 'react';

interface WebHIDPanelProps {
  onHIDEvent: (event: string, buttonType?: string) => void;
}

const WebHIDPanel: React.FC<WebHIDPanelProps> = ({ onHIDEvent }) => {
  const [isConnected, setIsConnected] = useState(false);
  const deviceRef = useRef<HIDDevice | null>(null);

  const connectHID = async () => {
    try {
      const devices = await (navigator as any).hid.requestDevice({ filters: [] });
      if (devices.length > 0) {
        deviceRef.current = devices[0];
        await deviceRef.current.open();
        deviceRef.current.addEventListener('inputreport', (e: any) => {
          // Parse the HID report data
          const { reportId, data } = e;
          const dataView = new DataView(data.buffer);
          const bytes: number[] = [];
          
          // Convert DataView to byte array
          for (let i = 0; i < dataView.byteLength; i++) {
            bytes.push(dataView.getUint8(i));
          }
          
          // Show button press with byte signature
          let buttonType = '';
          let buttonDescription = '';
          
          if (bytes[0] === 1) { // Button pressed
            const signature = bytes.slice(0, 10).join(',');
            buttonType = 'pressed'; // Mark as any button press
            buttonDescription = `Headset Button Pressed - Signature: [${signature}]`;
          }
          
          const message = buttonDescription 
            ? `🎯 ${buttonDescription}`
            : `WebHID data: [${bytes.slice(0, 10).join(', ')}...]`;
          
          onHIDEvent(message, buttonType);
        });
        setIsConnected(true);
        onHIDEvent('WebHID: Device connected successfully');
      }
    } catch (e: any) {
      onHIDEvent('WebHID: Connection cancelled or failed - ' + e.message);
    }
  };

  const disconnectHID = async () => {
    if (deviceRef.current) {
      await deviceRef.current.close();
      deviceRef.current = null;
      setIsConnected(false);
      onHIDEvent('WebHID: Device disconnected');
    }
  };

  return (
    <div>
      <strong>WebHID Integration</strong>
      <div>(Connect Poly/Plantronics headset)</div>
      <div style={{ background: '#fff3cd', padding: '8px', borderRadius: '4px', margin: '8px 0', fontSize: '12px', border: '1px solid #ffc107' }}>
        ⚠️ <strong>Close Microsoft Teams first!</strong> Teams intercepts headset buttons.
      </div>
      <button onClick={connectHID} disabled={isConnected}>
        Connect Headset
      </button>
      {isConnected && (
        <button onClick={disconnectHID}>Disconnect</button>
      )}
    </div>
  );
};

export default WebHIDPanel;
