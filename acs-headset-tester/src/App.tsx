
import React, { useState, useRef, useEffect } from 'react';
import { CallClient, CallAgent, DeviceManager, Call } from '@azure/communication-calling';
import { AzureCommunicationTokenCredential } from '@azure/communication-common';
import DeviceSettingsPanel from './DeviceSettingsPanel';
import LogPanel from './LogPanel';
import TestRunner, { TestRunnerRef } from './TestRunner';
import WebHIDPanel from './WebHIDPanel';
import PolySpokesPanel from './PolySpokesPanel';
import TranscriptPanel from './TranscriptPanel';

// const ACS_ENDPOINT = 'https://azurecommservice-demo.unitedstates.communication.azure.com';

const App: React.FC = () => {
  // State for ACS
  const [userToken, setUserToken] = useState('');
  const [callAgent, setCallAgent] = useState<CallAgent | null>(null);
  const [deviceManager, setDeviceManager] = useState<DeviceManager | null>(null);
  const [call, setCall] = useState<Call | null>(null);
  const [callee, setCallee] = useState('');
  const [log, setLog] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [isGeneratingTokens, setIsGeneratingTokens] = useState(false);

  // Refs
  const callClientRef = useRef<CallClient | null>(null);
  const testRunnerRef = useRef<TestRunnerRef>(null);
  const activeTestRef = useRef<string>('');

  // Generate test users and tokens
  const generateTestUsers = async () => {
    setIsGeneratingTokens(true);
    setLog(l => [...l, '🔄 Generating test users...']);
    
    try {
      const response = await fetch('http://localhost:3001/api/generate-tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to generate tokens');
      }
      
      const data = await response.json();
      
      // Set User 1 token and User 2 ID
      setUserToken(data.user1.token);
      setCallee(data.user2.userId);
      
      setLog(l => [...l, '✓ Test users generated successfully']);
      setLog(l => [...l, `User 1 (You): ${data.user1.userId}`]);
      setLog(l => [...l, `User 2 (Test partner): ${data.user2.userId}`]);
      
      // Auto-initialize with the generated token
      setTimeout(() => initACS(data.user1.token), 500);
      
    } catch (error: any) {
      setLog(l => [...l, `✗ Error generating tokens: ${error.message}`]);
    } finally {
      setIsGeneratingTokens(false);
    }
  };

  // Initialize ACS
  const initACS = async (token?: string) => {
    const tokenToUse = token || userToken;
    if (!tokenToUse || isInitializing) return;
    setIsInitializing(true);
    setLog(l => [...l, '⏳ Initializing ACS...']);
    try {
      const callClient = new CallClient();
      callClientRef.current = callClient;
      const credential = new AzureCommunicationTokenCredential(tokenToUse);
      const agent = await callClient.createCallAgent(credential);
      setCallAgent(agent);
      const dm = await callClient.getDeviceManager();
      setDeviceManager(dm);
      setIsInitialized(true);
      setLog(l => [...l, '✓ ACS Initialized - Ready to call']);
    } catch (error: any) {
      setLog(l => [...l, `✗ Error initializing ACS: ${error.message}`]);
      setIsInitialized(false);
    } finally {
      setIsInitializing(false);
    }
  };

  // Place a call
  const placeCall = async () => {
    if (!callAgent || !callee) return;
    try {
      const newCall = callAgent.startCall([{ communicationUserId: callee }]);
      setCall(newCall);
      setLog(l => [...l, `📞 Calling ${callee}...`]);
      
      // Listen for call state changes
      newCall.on('stateChanged', () => {
        setLog(l => [...l, `Call state: ${newCall.state}`]);
      });
    } catch (error: any) {
      if (error.message?.includes('yourself')) {
        setLog(l => [...l, `✗ ERROR: Cannot call yourself! You need to generate a DIFFERENT user in Azure Portal and use that user's ID.`]);
      } else {
        setLog(l => [...l, `✗ Error placing call: ${error.message}`]);
      }
    }
  };

  // End call
  const endCall = async () => {
    if (call) {
      try {
        await call.hangUp();
        setCall(null);
        setLog(l => [...l, '✓ Call ended']);
      } catch (error: any) {
        setLog(l => [...l, `✗ Error ending call: ${error.message}`]);
      }
    }
  };

  // Device change handler
  const handleDeviceChange = async (mic: any, speaker: any) => {
    if (deviceManager) {
      if (mic && mic.id) await deviceManager.selectMicrophone(mic);
      if (speaker && speaker.id) await deviceManager.selectSpeaker(speaker);
      setLog(l => [...l, `Device changed: mic=${mic?.name || ''}, speaker=${speaker?.name || ''}`]);
    }
  };

  // Test runner handler
  const handleRunTest = (test: string) => {
    activeTestRef.current = test;
    setLog(l => [...l, `🧪 Test started: ${test} - Press the correct button on your headset now...`]);
  };

  // WebHID event handler
  const handleHIDEvent = (event: string, buttonType?: string) => {
    setLog(l => [...l, event]);
    
    // Check if we're running a test and any button was pressed
    if (activeTestRef.current && buttonType === 'pressed' && testRunnerRef.current) {
      const testName = activeTestRef.current;
      testRunnerRef.current.resetTest();
      activeTestRef.current = '';
      setLog(l => [...l, `✅ TEST COMPLETE! "${testName}" test finished - Headset button detected!`]);
    }
  };

  // Poly Spokes event handler
  const handleSpokesEvent = (event: string) => {
    setLog(l => [...l, event]);
  };

  // Transcript event handler
  const handleTranscriptUpdate = (text: string) => {
    // Optionally log final transcripts to the event log
    // setLog(l => [...l, `🗣️ Transcript: ${text}`]);
  };

  return (
    <div style={{ maxWidth: 900, margin: '20px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
      <h1 style={{ color: '#0078d4' }}>🎧 Poly Headset Tester with Azure Communication Services</h1>
      
      {/* Setup Section */}
      {!isInitialized && (
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h2 style={{ marginTop: 0 }}>Quick Start</h2>
          <p style={{ fontSize: '15px', marginBottom: '16px' }}>
            Click the button below to automatically generate test users and initialize the application.
            No Azure Portal needed!
          </p>
          <button
            onClick={generateTestUsers}
            disabled={isGeneratingTokens || isInitializing}
            style={{
              padding: '16px 32px',
              fontSize: '18px',
              background: isGeneratingTokens || isInitializing ? '#ccc' : '#0078d4',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: isGeneratingTokens || isInitializing ? 'not-allowed' : 'pointer',
              fontWeight: 'bold'
            }}
          >
            {isGeneratingTokens ? '⏳ Generating Test Users...' : isInitializing ? '⏳ Initializing...' : '🚀 Start Testing'}
          </button>
          
          <details style={{ marginTop: '20px', fontSize: '14px' }}>
            <summary style={{ cursor: 'pointer', color: '#0078d4', fontWeight: 'bold' }}>
              Advanced: Use your own ACS credentials
            </summary>
            <div style={{ marginTop: '12px', padding: '12px', background: '#fff', borderRadius: '4px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                ACS User Token:
              </label>
              <input 
                type="text" 
                value={userToken} 
                onChange={e => setUserToken(e.target.value)} 
                placeholder="eyJ... (paste token from Azure portal)"
                style={{ width: '100%', padding: '8px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc', marginBottom: '12px' }} 
              />
              <button
                onClick={() => initACS()}
                disabled={!userToken || isInitializing}
                style={{
                  padding: '10px 20px',
                  fontSize: '14px',
                  background: !userToken || isInitializing ? '#ccc' : '#0078d4',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: !userToken || isInitializing ? 'not-allowed' : 'pointer'
                }}
              >
                Initialize with Custom Token
              </button>
            </div>
          </details>
        </div>
      )}

      {/* Call Section - Only show when initialized */}
      {isInitialized && (
        <div style={{ background: '#e8f4f8', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h2 style={{ marginTop: 0 }}>Make a Test Call</h2>
          <p style={{ fontSize: '14px', marginBottom: '16px' }}>
            A test partner user has been automatically generated. Click "Start Call" to initiate the test.
            <br/>
            <strong>Note:</strong> The call will timeout since no one will answer, but you can still test your headset buttons below.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              onClick={placeCall} 
              disabled={!callAgent || !callee || !!call}
              style={{ 
                padding: '12px 24px', 
                fontSize: '16px', 
                background: call ? '#ccc' : '#0078d4', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: call ? 'not-allowed' : 'pointer',
                fontWeight: 'bold'
              }}
            >
              📞 Start Call
            </button>
            <button 
              onClick={endCall} 
              disabled={!call}
              style={{ 
                padding: '12px 24px', 
                fontSize: '16px', 
                background: !call ? '#ccc' : '#d13438', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: !call ? 'not-allowed' : 'pointer',
                fontWeight: 'bold'
              }}
            >
              ❌ End Call
            </button>
          </div>
        </div>
      )}

      {/* Device Settings */}
      {isInitialized && <DeviceSettingsPanel deviceManager={deviceManager} onDeviceChange={handleDeviceChange} />}
      
      {/* Transcript Panel */}
      {isInitialized && <TranscriptPanel isCallActive={!!call} onTranscriptUpdate={handleTranscriptUpdate} />}
      
      {/* Headset Integration Section */}
      {isInitialized && (
        <div style={{ marginTop: '20px', marginBottom: '20px' }}>
          <h2>🎧 Test Your Poly Headset</h2>
          <div style={{ background: '#d4edda', padding: '12px', borderRadius: '4px', marginBottom: '16px', fontSize: '14px', border: '1px solid #c3e6cb' }}>
            ✓ <strong>Test headset buttons now!</strong> No active call required.
            <br/>
            Click a test button below, then press the corresponding button on your physical headset.
          </div>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1', minWidth: '300px', background: '#fff3cd', padding: '16px', borderRadius: '8px' }}>
              <WebHIDPanel onHIDEvent={handleHIDEvent} />
            </div>
            <div style={{ flex: '1', minWidth: '300px', background: '#d1ecf1', padding: '16px', borderRadius: '8px' }}>
              <PolySpokesPanel onSpokesEvent={handleSpokesEvent} />
            </div>
          </div>
        </div>
      )}

      {/* Test Runner */}
      {isInitialized && <TestRunner ref={testRunnerRef} onRunTest={handleRunTest} />}
      
      {/* Event Log */}
      <LogPanel logs={log} />
    </div>
  );
};

export default App;
