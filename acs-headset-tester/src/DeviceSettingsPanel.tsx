import React, { useEffect, useState } from 'react';

interface DeviceSettingsPanelProps {
  deviceManager: any;
  onDeviceChange: (mic: any, speaker: any) => void;
}

const DeviceSettingsPanel: React.FC<DeviceSettingsPanelProps> = ({ deviceManager, onDeviceChange }) => {
  const [mics, setMics] = useState<any[]>([]);
  const [speakers, setSpeakers] = useState<any[]>([]);
  const [selectedMic, setSelectedMic] = useState<any>(null);
  const [selectedSpeaker, setSelectedSpeaker] = useState<any>(null);

  useEffect(() => {
    if (!deviceManager) return;
    
    const loadDevices = async () => {
      const microphones = await deviceManager.getMicrophones();
      const speakerDevices = await deviceManager.getSpeakers();
      
      setMics(microphones);
      setSpeakers(speakerDevices);

      // Auto-select Poly devices (or first available)
      const polyMic = microphones.find((d: any) => 
        d.name.toLowerCase().includes('poly') || 
        d.name.toLowerCase().includes('plantronics')
      ) || microphones[0];
      
      const polySpeaker = speakerDevices.find((d: any) => 
        d.name.toLowerCase().includes('poly') || 
        d.name.toLowerCase().includes('plantronics')
      ) || speakerDevices[0];

      if (polyMic) {
        setSelectedMic(polyMic);
        await deviceManager.selectMicrophone(polyMic);
      }
      
      if (polySpeaker) {
        setSelectedSpeaker(polySpeaker);
        await deviceManager.selectSpeaker(polySpeaker);
      }

      onDeviceChange(polyMic, polySpeaker);
    };

    loadDevices();
  }, [deviceManager]);

  return (
    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #ddd' }}>
      <h3 style={{ marginTop: 0 }}>🎤 Device Settings (Poly Auto-Selected)</h3>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <label style={{ flex: '1', minWidth: '200px' }}>
          <strong>Microphone:</strong>
          <select 
            value={selectedMic?.id || ''} 
            onChange={async (e) => {
              const mic = mics.find((d: any) => d.id === e.target.value);
              setSelectedMic(mic);
              if (mic) await deviceManager.selectMicrophone(mic);
              onDeviceChange(mic, selectedSpeaker);
            }}
            style={{ width: '100%', padding: '8px', marginTop: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="">Select Microphone</option>
            {mics.map((d: any) => (
              <option key={d.id} value={d.id}>
                {d.name.includes('Poly') || d.name.includes('Plantronics') ? '🎧 ' : ''}{d.name}
              </option>
            ))}
          </select>
        </label>
        <label style={{ flex: '1', minWidth: '200px' }}>
          <strong>Speaker:</strong>
          <select 
            value={selectedSpeaker?.id || ''} 
            onChange={async (e) => {
              const speaker = speakers.find((d: any) => d.id === e.target.value);
              setSelectedSpeaker(speaker);
              if (speaker) await deviceManager.selectSpeaker(speaker);
              onDeviceChange(selectedMic, speaker);
            }}
            style={{ width: '100%', padding: '8px', marginTop: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="">Select Speaker</option>
            {speakers.map((d: any) => (
              <option key={d.id} value={d.id}>
                {d.name.includes('Poly') || d.name.includes('Plantronics') ? '🎧 ' : ''}{d.name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
};

export default DeviceSettingsPanel;
