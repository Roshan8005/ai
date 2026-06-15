/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { Roadmap } from './components/Roadmap';
import { LayoutDashboard, Target } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'roadmap' | 'chat'>('roadmap');

  return (
    <div className="flex h-screen bg-[#0A0A0B] overflow-hidden">
      {/* Navigation Rail */}
      <nav className="w-16 shrink-0 border-r border-white/5 bg-[#0D0D0F] flex flex-col items-center py-6 gap-6 z-20">
        <button
          onClick={() => setCurrentView('roadmap')}
          className={`p-3 rounded-xl transition-all ${
            currentView === 'roadmap' 
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
              : 'text-white/40 hover:text-white/80 hover:bg-white/5'
          }`}
          title="Strategic Roadmap"
        >
          <Target className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrentView('chat')}
          className={`p-3 rounded-xl transition-all ${
            currentView === 'chat' 
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
              : 'text-white/40 hover:text-white/80 hover:bg-white/5'
          }`}
          title="Test Interface"
        >
          <LayoutDashboard className="w-5 h-5" />
        </button>
      </nav>

      <main className="flex-1 flex overflow-hidden relative">
        {currentView === 'roadmap' ? <Roadmap /> : <ChatInterface />}
      </main>
    </div>
  );
}
