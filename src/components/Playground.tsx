import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { Settings, Play, Sparkles, Sliders, Database, Cpu, Info } from 'lucide-react';
import { useState, useEffect } from 'react';

export const Playground = () => {
  const { 
    temperature, topK, topP, input, phase, 
    setParams, setPhase, setIsProcessing 
  } = useStore();
  
  const [probabilities, setProbabilities] = useState<{ word: string; prob: number; cumulative: number }[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Simulate AI processing based on parameters
  useEffect(() => {
    const generateProbabilities = () => {
      const words = ['Intelligence', 'Creative', 'Helpful', 'Efficient', 'Complex', 'Simple', 'Dynamic', 'Nuanced'];
      const baseProbs = words.map(() => Math.random());
      
      // Apply temperature
      const adjustedProbs = baseProbs.map(p => Math.pow(p, 1 / (temperature + 0.1)));
      const sum = adjustedProbs.reduce((a, b) => a + b, 0);
      
      let results = words.map((word, i) => ({
        word,
        prob: (adjustedProbs[i] / sum) * 100,
        cumulative: 0
      })).sort((a, b) => b.prob - a.prob);

      // Apply Top-K
      results = results.slice(0, Math.max(1, Math.floor((topK / 100) * words.length)));
      
      // Apply Top-P (Nucleus)
      let cumulative = 0;
      results = results.filter(item => {
        const keep = cumulative < topP * 100;
        cumulative += item.prob;
        item.cumulative = cumulative;
        return keep;
      });
      
      setProbabilities(results);
    };

    generateProbabilities();
  }, [temperature, topK, topP, input]);

  const handleRun = () => {
    setIsGenerating(true);
    setIsProcessing(true);
    
    // Phase 1: Pre-fill (Detective gathering clues)
    setPhase('pre-fill');
    
    setTimeout(() => {
      // Phase 2: Decoding (Detective writing the report)
      setPhase('decoding');
      
      setTimeout(() => {
        setIsGenerating(false);
        setIsProcessing(false);
        setPhase('idle');
      }, 2000);
    }, 1000);
  };

  return (
    <section id="playground" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">Interactive Playground</h2>
          <p className="text-zinc-500 text-sm">Experiment with parameters from Stanford's CS336 Lecture on Inference.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Controls */}
          <div className="w-full lg:w-80 space-y-6">
            <div className="glass p-6 rounded-2xl space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Sliders className="text-indigo-400" size={20} />
                <h3 className="font-bold text-lg">Sampling Params</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold uppercase text-zinc-500">Temperature</label>
                    <span className="text-xs font-mono text-indigo-400">{temperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={temperature}
                    onChange={(e) => setParams({ temperature: parseFloat(e.target.value) })}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold uppercase text-zinc-500">Top-K</label>
                    <span className="text-xs font-mono text-indigo-400">{topK}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={topK}
                    onChange={(e) => setParams({ topK: parseInt(e.target.value) })}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold uppercase text-zinc-500">Top-P (Nucleus)</label>
                    <span className="text-xs font-mono text-indigo-400">{topP}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.05"
                    value={topP}
                    onChange={(e) => setParams({ topP: parseFloat(e.target.value) })}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>
              </div>

              <button
                onClick={handleRun}
                disabled={isGenerating}
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
              >
                {isGenerating ? "Processing..." : "Run Inference"}
              </button>
            </div>

            {/* Bottleneck Indicator */}
            <div className="glass p-4 rounded-xl border-l-4 border-amber-500/50">
              <div className="flex items-center gap-2 mb-2">
                <Info size={14} className="text-amber-400" />
                <span className="text-[10px] font-bold uppercase text-zinc-400">Bottleneck Info</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                {phase === 'pre-fill' ? (
                  <span className="text-indigo-300 font-medium">Pre-fill Phase: Compute Bound (FLOPs). The GPU is busy crunching the whole prompt!</span>
                ) : phase === 'decoding' ? (
                  <span className="text-pink-300 font-medium">Decoding Phase: Memory Bound (Bandwidth). The GPU is waiting for the KV cache to arrive from memory!</span>
                ) : (
                  "Inference transitions from compute-bound (prompt) to memory-bound (generation)."
                )}
              </p>
            </div>
          </div>

          {/* Visualization Area */}
          <div className="flex-1 space-y-6">
            <div className="glass p-8 rounded-3xl relative overflow-hidden min-h-[450px]">
              {/* Phase Indicator */}
              <div className="absolute top-6 left-8 flex items-center gap-4">
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                  phase === 'pre-fill' ? 'bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-zinc-800 text-zinc-500'
                }`}>
                  <Cpu size={12} /> Pre-fill
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                  phase === 'decoding' ? 'bg-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]' : 'bg-zinc-800 text-zinc-500'
                }`}>
                  <Database size={12} /> Decoding
                </div>
              </div>

              <div className="mt-12 space-y-8">
                <div>
                  <h4 className="text-xs font-bold text-zinc-600 uppercase tracking-tighter mb-4">Prompt Context</h4>
                  <div className="bg-black/40 p-6 rounded-2xl font-mono text-indigo-300 border border-white/5 relative">
                    {input}
                    {phase === 'decoding' && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-2 h-5 bg-indigo-500 ml-1 align-middle"
                      />
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-zinc-600 uppercase tracking-tighter flex justify-between">
                    <span>Probability Distribution</span>
                    <span className="text-indigo-400">Nucleus (Top-P: {topP})</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {probabilities.map((item, i) => (
                        <motion.div
                          key={item.word}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="p-4 bg-white/5 rounded-xl border border-white/5"
                        >
                          <div className="flex justify-between items-end mb-2">
                            <span className="font-bold text-zinc-200">{item.word}</span>
                            <span className="text-xs font-mono text-indigo-400">{item.prob.toFixed(1)}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${item.prob}%` }}
                              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400"
                            />
                          </div>
                          <div className="mt-2 text-[9px] text-zinc-600 uppercase font-bold tracking-widest">
                            Cumulative: {item.cumulative.toFixed(1)}%
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Animated Overlay for Phases */}
              <AnimatePresence>
                {phase !== 'idle' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    {phase === 'pre-fill' && (
                      <div className="absolute inset-0 bg-indigo-600/5 animate-pulse" />
                    )}
                    {phase === 'decoding' && (
                      <div className="absolute inset-0 bg-pink-600/5" />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
