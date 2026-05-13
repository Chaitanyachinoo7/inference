import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { Settings, Play, Sparkles, Sliders } from 'lucide-react';
import { useState, useEffect } from 'react';

export const Playground = () => {
  const { model, temperature, topK, input, setParams, setInput } = useStore();
  const [probabilities, setProbabilities] = useState<{ word: string; prob: number }[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Simulate AI processing based on parameters
  useEffect(() => {
    const generateProbabilities = () => {
      const words = ['Intelligence', 'Creative', 'Helpful', 'Efficient', 'Complex', 'Simple'];
      const baseProbs = words.map(() => Math.random());
      
      // Apply temperature (higher = more uniform/random, lower = more sharp/focused)
      const adjustedProbs = baseProbs.map(p => Math.pow(p, 1 / (temperature + 0.1)));
      const sum = adjustedProbs.reduce((a, b) => a + b, 0);
      
      let results = words.map((word, i) => ({
        word,
        prob: (adjustedProbs[i] / sum) * 100
      })).sort((a, b) => b.prob - a.prob);

      // Apply Top-K
      results = results.slice(0, Math.max(1, Math.floor((topK / 100) * words.length)));
      
      setProbabilities(results);
    };

    generateProbabilities();
  }, [temperature, topK, input]);

  const handleRun = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 1500);
  };

  return (
    <section id="playground" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Controls */}
          <div className="w-full md:w-80 space-y-6">
            <div className="glass p-6 rounded-2xl space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Sliders className="text-indigo-400" size={20} />
                <h3 className="font-bold text-lg">Parameters</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-zinc-400">Temperature</label>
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
                  <p className="text-[10px] text-zinc-500 mt-1">Controls randomness. Low = Predictable, High = Creative.</p>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-zinc-400">Top-K Sampling</label>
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
                  <p className="text-[10px] text-zinc-500 mt-1">Limits vocabulary to the top K most likely words.</p>
                </div>
              </div>

              <button
                onClick={handleRun}
                disabled={isGenerating}
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 group"
              >
                {isGenerating ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  >
                    <Settings size={18} />
                  </motion.div>
                ) : (
                  <>
                    <Play size={18} className="group-hover:scale-110 transition-transform" />
                    Run Inference
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Visualization */}
          <div className="flex-1 glass p-8 rounded-3xl relative overflow-hidden min-h-[400px]">
            <div className="absolute top-0 right-0 p-4">
              <Sparkles className="text-zinc-800" size={48} />
            </div>

            <div className="relative z-10 h-full flex flex-col">
              <div className="mb-8">
                <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4">Live Prediction Flow</h3>
                <div className="bg-black/20 p-4 rounded-xl font-mono text-indigo-300 border border-white/5">
                  {input} <span className="animate-pulse">_</span>
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <h4 className="text-xs font-bold text-zinc-600 uppercase mb-2">Probability Distribution</h4>
                <AnimatePresence mode="popLayout">
                  {probabilities.map((item, i) => (
                    <motion.div
                      key={item.word}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.05 }}
                      className="space-y-1"
                    >
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-zinc-300">{item.word}</span>
                        <span className="text-zinc-500">{item.prob.toFixed(1)}%</span>
                      </div>
                      <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.prob}%` }}
                          className={`h-full bg-gradient-to-r from-indigo-500 to-indigo-400`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm flex items-center justify-center"
                >
                  <div className="text-center space-y-4">
                    <div className="flex gap-1 justify-center">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -10, 0] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                          className="w-2 h-2 bg-indigo-500 rounded-full"
                        />
                      ))}
                    </div>
                    <p className="text-sm font-medium text-indigo-300">Neural Network Thinking...</p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
