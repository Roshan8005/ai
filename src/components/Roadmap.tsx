import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, 
  BrainCircuit, 
  Layers, 
  Network, 
  ChevronRight,
  X,
  CheckCircle2
} from 'lucide-react';

type Phase = {
  id: string;
  number: number;
  title: string;
  shortDesc: string;
  icon: React.ReactNode;
  details: string[];
  thinking: string;
  status: 'current' | 'upcoming' | 'future';
};

const phases: Phase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Fix the foundation first',
    shortDesc: 'Prompt surgery, Identity cleanup, Removal of absolute safety claims.',
    icon: <Wrench className="w-6 h-6" />,
    details: [
      'Conduct prompt surgery to remove aesthetic "log" noise.',
      'Cleanup identity definitions to prevent unnecessary repetition.',
      'Remove absolute safety claims which are a liability.',
      'Establish a credible first impression for evaluating developers.'
    ],
    thinking: 'Before building anything new, the current prompt needs surgery. The "log" aesthetic is noise, the identity repeats itself unnecessarily, and the absolute safety claims are a liability. Clean these up so the product has a credible first impression for developers evaluating it.',
    status: 'current'
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Build what makes you different',
    shortDesc: 'Buddhi core, Visible causal chains, Clinical RAG, Developer APIs.',
    icon: <BrainCircuit className="w-6 h-6" />,
    details: [
      'Launch the Buddhi reasoning engine as the core differentiator.',
      'Make causal chains visibly verifiable in outputs, not just labeled.',
      'Establish a RAG layer over vetted sources (Grey\'s Anatomy, PubMed, clinical guidelines).',
      'Deploy the first stable Developer API surface.'
    ],
    thinking: 'The real differentiator is the Buddhi reasoning engine — making causal chains actually visible in outputs, not just labelled. This is what no generic medical AI does. Pair it with a RAG layer over vetted anatomical/clinical sources (Grey\'s Anatomy, PubMed, clinical guidelines) and a proper developer API. This is your v1.',
    status: 'upcoming'
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Become a platform',
    shortDesc: 'Multimodal, Specialty modules (ENT, Ophthalmology), EHR hooks.',
    icon: <Layers className="w-6 h-6" />,
    details: [
      'Expand to multimodal processing (images, patient lab reports).',
      'Launch dedicated specialty modules (ENT, ophthalmology, neurology).',
      'Develop standard EHR integration hooks.',
      'Migrate to fully HIPAA-ready architecture for institutional clients.'
    ],
    thinking: 'Once the core works, expand to multimodal (images, lab reports), specialty modules (the "Special Sense" name literally maps to ENT, ophthalmology, neurology — lean into that), and EHR hooks. Add HIPAA-ready architecture so institutional clients can take you seriously.',
    status: 'future'
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Scale through partnerships',
    shortDesc: 'Medical institutions, Expert validation loops, Accuracy claims.',
    icon: <Network className="w-6 h-6" />,
    details: [
      'Target medical institutions and university research departments.',
      'Implement a robust expert validation feedback loop.',
      'Publish rigorously tested accuracy claims based on clinical data.',
      'Scale adoption through enterprise institutional partnerships.'
    ],
    thinking: 'The path to scale is medical institutions and universities, not individual users. An expert validation feedback loop is also essential — it is what lets you eventually make defensible accuracy claims.',
    status: 'future'
  }
];

export const Roadmap: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<Phase | null>(null);

  const getStatusColor = (status: Phase['status']) => {
    switch (status) {
      case 'current': return 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10';
      case 'upcoming': return 'text-amber-400 border-amber-400/30 bg-amber-400/10';
      case 'future': return 'text-blue-400 border-blue-400/30 bg-blue-400/10';
    }
  };

  return (
    <div className="flex-1 bg-[#0A0A0B] text-[#E1E1E3] font-sans p-6 md:p-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <div className="inline-block px-3 py-1 mb-4 text-xs font-mono tracking-wider text-emerald-400 border border-emerald-400/20 rounded-full bg-emerald-400/10">
            STRATEGIC ROADMAP
          </div>
          <h1 className="text-3xl font-semibold tracking-tight mb-4">RGAI: Product Evolution</h1>
          <p className="text-white/60 leading-relaxed max-w-2xl">
            A comprehensive product roadmap for RGAI targeting developer and researcher audiences. 
            The single most important decision right now: <strong className="text-white">pick one specialty to go deep on first</strong> (e.g., ENT or ophthalmology).
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          {/* Timeline connecting line background for desktop aesthetics */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-white/10 -translate-x-1/2 pointer-events-none" />

          {phases.map((phase) => (
            <motion.div
              key={phase.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedPhase(phase)}
              className={`cursor-pointer rounded-2xl p-6 border transition-all ${
                selectedPhase?.id === phase.id
                  ? 'bg-white/10 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.05)]'
                  : 'bg-[#0D0D0F] border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl border ${getStatusColor(phase.status)}`}>
                  {phase.icon}
                </div>
                <div className="text-[10px] font-mono tracking-wider uppercase opacity-50 flex items-center gap-2">
                  <span>Phase {phase.number}</span>
                  {phase.status === 'current' && <span className="bg-emerald-400/20 text-emerald-400 px-2 py-0.5 rounded-sm">Active</span>}
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">{phase.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-6">
                {phase.shortDesc}
              </p>
              
              <div className="flex items-center text-xs font-medium text-emerald-400 group">
                Review details
                <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal/Detail View */}
        <AnimatePresence>
          {selectedPhase && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedPhase(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0D0D0F] border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl"
              >
                <div className={`h-2 w-full ${selectedPhase.status === 'current' ? 'bg-emerald-400' : selectedPhase.status === 'upcoming' ? 'bg-amber-400' : 'bg-blue-400'}`} />
                
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="text-[10px] font-mono tracking-wider uppercase text-white/40 mb-2">
                        Phase {selectedPhase.number}
                      </div>
                      <h2 className="text-2xl font-semibold tracking-tight">{selectedPhase.title}</h2>
                    </div>
                    <button
                      onClick={() => setSelectedPhase(null)}
                      className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/60"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-xs font-mono tracking-wider uppercase text-emerald-400 mb-3">The Thinking</h4>
                    <p className="text-white/80 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10 italic">
                      "{selectedPhase.thinking}"
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono tracking-wider uppercase text-white/40 mb-4">Key Objectives</h4>
                    <ul className="space-y-4">
                      {selectedPhase.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${
                            selectedPhase.status === 'current' ? 'text-emerald-400' : 
                            selectedPhase.status === 'upcoming' ? 'text-amber-400' : 
                            'text-blue-400'
                          }`} />
                          <span className="text-sm text-white/70 leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
