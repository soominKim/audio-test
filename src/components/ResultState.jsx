import React from 'react';

const ResultState = ({ transcript, duration, onReset }) => {
  const handleCopy = () => {
    if (transcript) {
      navigator.clipboard.writeText(transcript);
      alert('Text copied to clipboard!');
    }
  };

  const formatTime = (totalSeconds) => {
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
  });

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen mesh-gradient relative pb-32">
      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-white/50 backdrop-blur-sm dark:bg-slate-900/50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-icons-round">mic_none</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight">Voice Record</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-slate-500 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Processing Complete
          </span>
          <button className="bg-primary/10 hover:bg-primary/20 text-primary p-2 rounded-full transition-colors">
            <span className="material-icons-round">settings</span>
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto pt-32 pb-20 px-6">
        {/* Audio Control Section */}
        <section className="mb-12 text-center">
          <div className="inline-flex items-center gap-4 bg-white/50 dark:bg-slate-800/50 p-4 rounded-full border border-white/20 shadow-sm mb-8">
            <button className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform">
              <span className="material-icons-round">play_arrow</span>
            </button>
            <div className="w-64 h-8 flex items-center gap-1 overflow-hidden">
              {/* Waveform simulation */}
              {[...Array(20)].map((_, i) => (
                  <div key={i} className={`w-1 bg-primary${i % 2 === 0 ? '' : '/40'} rounded-full`} style={{height: `${Math.random() * 24 + 8}px`}}></div>
              ))}
            </div>
            <span className="text-sm font-semibold pr-4">{formatTime(duration)}</span>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">Transcription Result</h2>
            <p className="text-slate-500 font-medium">Recorded on {currentDate}</p>
          </div>
        </section>

        {/* Main Transcription Card */}
        <div className="relative group">
          {/* Decorative Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 rounded-xl blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
          <article className="relative bg-white dark:bg-slate-900 rounded-xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-slate-100 dark:border-slate-800 p-12 md:p-16">
            {/* Meta Info */}
            <div className="flex justify-between items-center mb-10 pb-10 border-b border-slate-50 dark:border-slate-800">
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Language</span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">English (US)</span>
                </div>
                <div className="w-px h-8 bg-slate-100 dark:bg-slate-800"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Confidence</span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">98.4%</span>
                </div>
              </div>
              <button className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                <span className="material-icons-round text-lg">translate</span>
                Translate
              </button>
            </div>

            {/* Text Content */}
            <div className="space-y-8">
              <p className="text-2xl md:text-3xl leading-relaxed text-slate-900 dark:text-slate-100 font-medium tracking-tight">
                <span className="text-slate-300 dark:text-slate-600 mr-4 font-mono text-sm align-middle select-none">00:00</span>
                {transcript}
              </p>
            </div>

            {/* Card Footer Actions */}
            <div className="mt-20 pt-10 border-t border-slate-50 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-center sm:justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-6 py-3 rounded-full transition-all group/btn">
                  <span className="material-icons-round text-primary group-hover/btn:scale-110 transition-transform">content_copy</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">Copy Text</span>
                </button>
                <button className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-6 py-3 rounded-full transition-all group/btn">
                  <span className="material-icons-round text-primary group-hover/btn:scale-110 transition-transform">ios_share</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">Share</span>
                </button>
              </div>
              <div className="flex items-center gap-4">
                <button className="text-slate-400 hover:text-red-500 transition-colors p-2">
                  <span className="material-icons-round">delete_outline</span>
                </button>
                <button className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                  Save to Notes
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Labs Aesthetic Decorative Element */}
        <div className="mt-16 flex flex-col items-center gap-4 opacity-40">
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-primary/30"></div>
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">Powered by Neural Voice Engine</p>
        </div>
      </main>

      {/* Bottom Navigation Bar (Floating) */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <div className="glass-panel px-4 py-3 rounded-full flex items-center gap-2 shadow-2xl shadow-black/5 dark:bg-slate-800/80">
          <button
            onClick={onReset}
            className="p-3 text-slate-400 hover:text-primary transition-colors" title="Home">
            <span className="material-icons-round">home</span>
          </button>
          <button className="p-3 text-slate-400 hover:text-primary transition-colors">
            <span className="material-icons-round">folder_open</span>
          </button>
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-1"></div>
          <button
            onClick={onReset}
            className="w-12 h-12 bg-primary rounded-full text-white flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 transition-transform">
            <span className="material-icons-round">add</span>
          </button>
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-1"></div>
          <button className="p-3 text-primary transition-colors">
            <span className="material-icons-round">description</span>
          </button>
          <button className="p-3 text-slate-400 hover:text-primary transition-colors">
            <span className="material-icons-round">person_outline</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultState;
