import React from 'react';

const ActiveState = ({ onStopRecording, duration, transcript }) => {
  // Format duration (seconds) to MM:SS
  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display overflow-hidden">
      {/* Top Navigation / Header */}
      <header className="p-8 flex justify-between items-center w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-icons text-xl">mic</span>
          </div>
          <span className="text-xl font-bold tracking-tight">Voice Record</span>
        </div>
        <div className="flex items-center gap-6">
          {/* Dimmed Language Toggle */}
          <div className="bg-white/50 dark:bg-white/5 p-1 rounded-full border border-slate-200/50 dark:border-white/10 opacity-50 cursor-not-allowed">
            <div className="flex items-center gap-1 px-4 py-2 bg-white dark:bg-slate-800 rounded-full shadow-sm">
              <span className="material-icons text-sm text-primary">language</span>
              <span className="text-sm font-medium">English (US)</span>
            </div>
          </div>
          {/* Status Indicator */}
          <div className="flex items-center gap-2 bg-red-50 dark:bg-red-500/10 px-4 py-2 rounded-full border border-red-100 dark:border-red-500/20">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-widest">Live</span>
          </div>
        </div>
      </header>

      {/* Main Content Area: Waveform */}
      <main className="flex-grow flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-5xl aspect-[21/9] bg-white dark:bg-slate-900 rounded-xl shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Google Labs-inspired Organic Waveform visualization */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 blur-3xl">
            <div className="w-96 h-96 bg-primary rounded-full"></div>
            <div className="w-80 h-80 bg-purple-500 rounded-full -ml-20"></div>
            <div className="w-72 h-72 bg-teal-400 rounded-full -mr-20"></div>
          </div>

          <div className="waveform-container relative z-10">
            {/* Mock Waveform Bars with varying heights */}
            <div className="wave-bar h-12"></div>
            <div className="wave-bar h-16"></div>
            <div className="wave-bar h-24"></div>
            <div className="wave-bar h-32"></div>
            <div className="wave-bar h-40"></div>
            <div className="wave-bar h-28"></div>
            <div className="wave-bar h-48"></div>
            <div className="wave-bar h-56"></div>
            <div className="wave-bar h-64"></div>
            <div className="wave-bar h-48"></div>
            <div className="wave-bar h-72"></div>
            <div className="wave-bar h-56"></div>
            <div className="wave-bar h-32"></div>
            <div className="wave-bar h-48"></div>
            <div className="wave-bar h-24"></div>
            <div className="wave-bar h-16"></div>
            <div className="wave-bar h-12"></div>
            <div className="wave-bar h-20"></div>
            <div className="wave-bar h-36"></div>
            <div className="wave-bar h-44"></div>
            <div className="wave-bar h-32"></div>
            <div className="wave-bar h-20"></div>
            <div className="wave-bar h-48"></div>
            <div className="wave-bar h-52"></div>
            <div className="wave-bar h-64"></div>
            <div className="wave-bar h-32"></div>
            <div className="wave-bar h-12"></div>
          </div>

          <div className="mt-12 text-center relative z-10 px-8">
            <p className="text-slate-400 dark:text-slate-500 text-sm font-medium tracking-wide uppercase">Capturing Audio</p>
            <h2 className="text-2xl font-semibold mt-2 text-slate-700 dark:text-slate-300 truncate max-w-3xl">
              {transcript || "Listening..."}
            </h2>
          </div>
        </div>
      </main>

      {/* Footer Controls */}
      <footer className="p-12 flex justify-center">
        <div className="bg-white dark:bg-slate-800 px-8 py-5 rounded-full shadow-xl border border-slate-100 dark:border-white/5 flex items-center gap-10">
          {/* Timer */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Duration</span>
            <span className="text-2xl font-bold tabular-nums text-slate-700 dark:text-white">
                {formatTime(duration)}
            </span>
          </div>

          {/* Stop Button */}
          <button
            onClick={onStopRecording}
            className="w-20 h-20 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/30 group">
            <div className="w-7 h-7 bg-white rounded-sm group-hover:rounded-md transition-all"></div>
          </button>

          {/* Storage/Size Info - Mocked for now */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Size</span>
            <span className="text-2xl font-bold tabular-nums text-slate-700 dark:text-white">1.2 MB</span>
          </div>
        </div>
      </footer>

      {/* Background Decorative Element (Apple-style Softness) */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
};

export default ActiveState;
