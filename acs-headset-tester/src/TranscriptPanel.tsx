import React, { useState, useEffect, useRef } from 'react';

interface TranscriptPanelProps {
  isCallActive: boolean;
  onTranscriptUpdate?: (text: string) => void;
}

const TranscriptPanel: React.FC<TranscriptPanelProps> = ({ isCallActive, onTranscriptUpdate }) => {
  const [transcripts, setTranscripts] = useState<Array<{ text: string; timestamp: string; isFinal: boolean }>>([]);
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check if browser supports Web Speech API
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
      addTranscript('🎤 Transcription started - speak into your headset...', false);
    };

    recognition.onresult = (event: any) => {
      const results = event.results;
      const lastResult = results[results.length - 1];
      const transcript = lastResult[0].transcript;
      const isFinal = lastResult.isFinal;

      if (transcript.trim()) {
        addTranscript(transcript, isFinal);
        if (onTranscriptUpdate) {
          onTranscriptUpdate(transcript);
        }
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setError(`Error: ${event.error}`);
      if (event.error === 'no-speech') {
        setError('No speech detected. Please speak into your headset.');
      } else if (event.error === 'audio-capture') {
        setError('Microphone not accessible. Please check your headset connection.');
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      // Auto-restart if call is still active
      if (isCallActive && recognitionRef.current) {
        try {
          recognition.start();
        } catch (e) {
          console.log('Recognition already started or ended');
        }
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isCallActive, onTranscriptUpdate]);

  const addTranscript = (text: string, isFinal: boolean) => {
    const timestamp = new Date().toLocaleTimeString();
    setTranscripts(prev => {
      // If it's an interim result, replace the last interim result
      if (!isFinal && prev.length > 0 && !prev[prev.length - 1].isFinal) {
        return [...prev.slice(0, -1), { text, timestamp, isFinal }];
      }
      // Otherwise, add as new entry
      return [...prev, { text, timestamp, isFinal }];
    });
  };

  const startTranscription = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error('Error starting recognition:', e);
        setError('Failed to start transcription. Please try again.');
      }
    }
  };

  const stopTranscription = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      addTranscript('🛑 Transcription stopped', false);
    }
  };

  const clearTranscripts = () => {
    setTranscripts([]);
  };

  return (
    <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ margin: 0, color: '#0078d4' }}>📝 Live Transcript</h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={startTranscription}
            disabled={isListening}
            style={{
              padding: '8px 16px',
              fontSize: '14px',
              background: isListening ? '#ccc' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isListening ? 'not-allowed' : 'pointer',
              fontWeight: 'bold'
            }}
          >
            {isListening ? '🎤 Listening...' : '▶️ Start Transcript'}
          </button>
          <button
            onClick={stopTranscription}
            disabled={!isListening}
            style={{
              padding: '8px 16px',
              fontSize: '14px',
              background: !isListening ? '#ccc' : '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: !isListening ? 'not-allowed' : 'pointer',
              fontWeight: 'bold'
            }}
          >
            ⏸️ Stop
          </button>
          <button
            onClick={clearTranscripts}
            style={{
              padding: '8px 16px',
              fontSize: '14px',
              background: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            🗑️ Clear
          </button>
        </div>
      </div>

      {error && (
        <div style={{ 
          background: '#f8d7da', 
          color: '#721c24', 
          padding: '12px', 
          borderRadius: '4px', 
          marginBottom: '12px',
          border: '1px solid #f5c6cb'
        }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ 
        background: 'white', 
        border: '1px solid #dee2e6', 
        borderRadius: '4px', 
        padding: '12px',
        minHeight: '200px',
        maxHeight: '400px',
        overflowY: 'auto',
        fontFamily: 'monospace',
        fontSize: '14px'
      }}>
        {transcripts.length === 0 ? (
          <div style={{ color: '#6c757d', textAlign: 'center', padding: '40px' }}>
            Click "Start Transcript" and speak into your headset to see transcription here...
          </div>
        ) : (
          transcripts.map((item, index) => (
            <div 
              key={index} 
              style={{ 
                marginBottom: '8px',
                padding: '8px',
                background: item.isFinal ? '#d4edda' : '#fff3cd',
                borderRadius: '4px',
                borderLeft: item.isFinal ? '4px solid #28a745' : '4px solid #ffc107'
              }}
            >
              <span style={{ color: '#6c757d', fontSize: '12px', marginRight: '8px' }}>
                [{item.timestamp}]
              </span>
              <span style={{ color: item.isFinal ? '#155724' : '#856404' }}>
                {item.text}
              </span>
              {!item.isFinal && (
                <span style={{ color: '#856404', fontSize: '12px', marginLeft: '8px' }}>
                  (interim)
                </span>
              )}
            </div>
          ))
        )}
      </div>

      <div style={{ 
        marginTop: '12px', 
        fontSize: '13px', 
        color: '#6c757d',
        padding: '10px',
        background: '#e7f3ff',
        borderRadius: '4px'
      }}>
        <strong>💡 Tip:</strong> Make sure your Poly headset is selected as the microphone in the Device Settings panel above.
        The transcription will capture audio from your active microphone device.
      </div>
    </div>
  );
};

export default TranscriptPanel;
