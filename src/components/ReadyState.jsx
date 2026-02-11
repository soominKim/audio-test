import React from 'react';

const ReadyState = ({ onStartRecording }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="w-full max-w-7xl mx-auto px-8 py-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <span className="material-icons-round">graphic_eq</span>
          </div>
          <span className="text-xl font-bold tracking-tight">VoiceRecord</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-icons-round">folder_open</span>
          </button>
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <span className="material-icons-round">settings</span>
          </button>
          <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden border border-white dark:border-slate-700">
            <img className="w-full h-full object-cover" alt="User profile avatar close up" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxG-oOkbRaheTA1FB0YU0IFV0jzzr1oEdpa8rhluc3sgPTbNGWQYjSy7BXSANcFnSuPrDHMdGX-8iq4jzSAmj6HRL8ZksofFQrRrewYzAcWbpFo_T8J-kJiA8RGSGSp_MiYgDcFb--QUhtqN32uWx-IPm9RL2RRLZ70Ktjh5CNLwq8jeXRpjyNrh2tJY3vi9YT1oFP9WO7uX52aESFxrNqxSsrvKlGWjrwMf6xumTrgRSrmCdHhmeaQxXOqLeg-93c_kgZ-ydBRSyB"/>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Hero Container */}
        <div className="w-full max-w-4xl bg-white dark:bg-slate-900/50 rounded-xl p-12 md:p-24 soft-shadow flex flex-col items-center relative overflow-hidden">
          {/* Subtle Decorative Background */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

          {/* Language Toggle */}
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-full flex items-center mb-16 relative">
            <button className="px-8 py-2.5 rounded-full text-sm font-semibold bg-white dark:bg-slate-700 shadow-sm text-primary transition-all">
              한국어
            </button>
            <button className="px-8 py-2.5 rounded-full text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all">
              English
            </button>
          </div>

          {/* Title Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-slate-900 dark:text-white leading-tight">
              Clear voice, <span className="text-primary">perfect text.</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-md mx-auto leading-relaxed">
              AI-powered transcription with studio-grade precision. Start recording with a single click.
            </p>
          </div>

          {/* Record Button */}
          <div className="relative group">
            {/* Outer Ring Decoration */}
            <div className="absolute inset-0 bg-primary/10 rounded-full scale-125 blur-xl group-hover:bg-primary/20 transition-all duration-500"></div>
            <button
              onClick={onStartRecording}
              className="record-pulse relative w-32 h-32 md:w-40 md:h-40 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center shadow-2xl shadow-primary/30 text-white transition-all">
              <span className="material-icons-round text-5xl md:text-6xl">mic</span>
            </button>
          </div>

          {/* Interaction Label */}
          <div className="mt-10 flex flex-col items-center gap-3">
            <span className="text-sm font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500">Click to record</span>
            {/* Status Badge */}
            <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-100 dark:border-emerald-900/30">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Microphone Ready</span>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl px-4">
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
              <span className="material-icons-round">bolt</span>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Instant Sync</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Transcribe in real-time as you speak with 99% accuracy.</p>
          </div>
          <div className="flex flex-col items-center text-center p-4 border-x border-slate-200/50 dark:border-slate-800/50">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
              <span className="material-icons-round">lock</span>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Private & Secure</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Audio is encrypted end-to-end and processed locally.</p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
              <span className="material-icons-round">auto_fix_high</span>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Smart Edit</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Automatically removes fillers like 'um' and 'uh' from text.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm gap-4">
        <div className="flex items-center gap-6">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-primary transition-colors" href="#">Support</a>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary/40"></span>
          <span>Cloud Sync Active: 1.2GB Free</span>
        </div>
      </footer>

      {/* Background Decoration Gradient */}
      <div className="fixed top-0 right-0 -z-10 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] pointer-events-none opacity-50"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] pointer-events-none opacity-50"></div>
    </div>
  );
};

export default ReadyState;
