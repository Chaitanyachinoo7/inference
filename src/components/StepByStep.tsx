import { motion } from 'motion/react';
import { Camera, Cpu, Layers, CheckCircle2, Search, ArrowRight, Database, Zap } from 'lucide-react';
import { useState } from 'react';

const steps = [
  {
    title: "Input Processing",
    icon: Camera,
    description: "The AI sees the world as a grid of numbers (pixels) or a sequence of tokens. Each input is converted into a high-dimensional vector.",
    details: "This is the 'Pre-fill' phase. The model processes the entire prompt at once, which is a compute-intensive task for the GPU's cores.",
    color: "indigo"
  },
  {
    title: "KV Caching (The Notes)",
    icon: Database,
    description: "Instead of re-reading everything for every new word, the AI saves 'notes' (Key-Value pairs) of what it has already processed.",
    details: "This optimization is critical. Without it, generating a 100-token response would take 100x longer! It turns a redundant task into an efficient one.",
    color: "amber"
  },
  {
    title: "Neural Layers",
    icon: Layers,
    description: "Data flows through layers of Attention and MLPs. The Attention mechanism uses the KV Cache to 'remember' the context.",
    details: "This is the 'Decoding' phase. It's memory-bound because we are constantly moving those 'notes' (KV caches) from slow memory to the fast GPU cores.",
    color: "pink"
  },
  {
    title: "Activation & Sampling",
    icon: Zap,
    description: "The AI calculates logits and applies Temperature, Top-K, and Top-P (Nucleus) sampling to pick the next token.",
    details: "Nucleus sampling (Top-P) dynamically picks the smallest set of words that together make up a probability threshold, ensuring both variety and sense.",
    color: "purple"
  },
  {
    title: "Autoregressive Loop",
    icon: CheckCircle2,
    description: "The chosen token is appended to the input, and the loop repeats until the 'End of Sentence' token is reached.",
    details: "Each step only processes ONE new token while reusing the KV Cache from all previous steps. This is how modern LLMs stay fast.",
    color: "emerald"
  }
];

export const StepByStep = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="breakdown" className="py-24 px-6 bg-zinc-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Mechanics of Modern Inference</h2>
          <p className="text-zinc-400">Insights from Stanford CS336: How models generate tokens efficiently.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
          {steps.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`relative flex flex-col items-center p-4 rounded-2xl transition-all ${
                activeStep === i ? 'bg-indigo-600/10 border border-indigo-500/30' : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className={`p-3 rounded-xl mb-3 ${
                activeStep === i ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-500'
              }`}>
                <step.icon size={20} />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-tighter text-center ${
                activeStep === i ? 'text-indigo-400' : 'text-zinc-500'
              }`}>
                {step.title}
              </span>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-zinc-800">
                  <ArrowRight size={16} />
                </div>
              )}
            </button>
          ))}
        </div>

        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden"
        >
          {(() => {
            const StepIcon = steps[activeStep].icon;
            return (
              <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                <div className={`p-6 rounded-3xl bg-${steps[activeStep].color}-500/20 text-${steps[activeStep].color}-400`}>
                  <StepIcon size={48} />
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold rounded">STEP {activeStep + 1}</span>
                    <h3 className="text-2xl font-bold text-white">{steps[activeStep].title}</h3>
                  </div>
                  <p className="text-lg text-zinc-300 leading-relaxed">
                    {steps[activeStep].description}
                  </p>
                  <div className="p-4 bg-black/20 rounded-xl border border-white/5">
                    <p className="text-sm text-zinc-400 italic">
                      <span className="font-bold text-zinc-500 uppercase text-[10px] block mb-1">Lecture Insight</span>
                      {steps[activeStep].details}
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}
          
          {/* Animated Background Element */}
          <motion.div
            key={`bg-${activeStep}`}
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.05, 0.1, 0.05]
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className={`absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-[100px] bg-${steps[activeStep].color}-500`}
          />
        </motion.div>
      </div>
    </section>
  );
};
