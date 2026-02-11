import React, { useState, useEffect } from 'react';
import ReadyState from './components/ReadyState';
import ActiveState from './components/ActiveState';
import ResultState from './components/ResultState';
import useSpeechRecognition from './hooks/useSpeechRecognition';

function App() {
  const [appState, setAppState] = useState('READY'); // READY, RECORDING, RESULT
  const { isRecording, transcript, error, startRecording, stopRecording } = useSpeechRecognition();
  const [duration, setDuration] = useState(0);

  // Sync appState with isRecording
  useEffect(() => {
    if (isRecording) {
      setAppState('RECORDING');
    } else {
      setAppState(current => current === 'RECORDING' ? 'RESULT' : current);
    }
  }, [isRecording]);

  // Manage timer
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  const handleStart = () => {
    setDuration(0);
    startRecording();
  };

  const handleStop = () => {
    stopRecording();
  };

  const handleReset = () => {
    setAppState('READY');
    setDuration(0);
  };

  if (error) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 p-4">
            <div className="p-6 bg-white text-red-700 rounded-xl shadow-lg border border-red-100 max-w-md text-center">
                <h3 className="text-lg font-bold mb-2">Error</h3>
                <p className="mb-4">{error?.message || error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    Reload App
                </button>
            </div>
        </div>
    );
  }

  return (
    <>
      {appState === 'READY' && (
        <ReadyState onStartRecording={handleStart} />
      )}
      {appState === 'RECORDING' && (
        <ActiveState
            onStopRecording={handleStop}
            duration={duration}
            transcript={transcript}
        />
      )}
      {appState === 'RESULT' && (
        <ResultState
            transcript={transcript}
            duration={duration}
            onReset={handleReset}
        />
      )}
    </>
  );
}

export default App;
