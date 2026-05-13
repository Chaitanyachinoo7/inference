import { motion } from 'motion/react';
import { 
  Brain, 
  Target, 
  Zap, 
  Fingerprint, 
  ChefHat, 
  Music, 
  Search,
  ArrowDown
} from 'lucide-react';
import { MetaphorCard } from './components/MetaphorCard';
import { Playground } from './components/Playground';
import { StepByStep } from './components/StepByStep';

const metaphors = [
  {
    title: "The Detective",
    concept: "Inference",
    description: "Inference is like a detective gathering clues to solve a case. The clues are your input data, and the solution is the model's prediction.",
    icon: Search,
    metaphor: "Every pixel is a footprint, every word is a fingerprint. The AI connects the dots to reveal the hidden truth.",
    color: "indigo"
  },
  {
    title: "The Master Chef",
    concept: "Weights & Biases",
    description: "Weights are like the amount of each ingredient in a recipe. Some spices are more important than others for the final taste.",
    icon: ChefHat,
    metaphor: "A pinch of salt (bias) might change everything, while a cup of flour (heavy weight) defines the core structure.",
    color: "pink"
  },
  {
    title: "The Conductor",
    concept: "Activation Functions",
    description: "Activation functions are like a conductor deciding which instruments should play louder or stay silent during a performance.",
    icon: Music,
    metaphor: "Only the notes that meet the intensity threshold get to join the symphony. Silence is just as important as sound.",
    color: "purple"
  }
];

function App() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[120px] animate-pulse delay-700" />
        </div>

        <div className="relative z-10 text-center max-w-4xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-indigo-300 text-sm font-medium mb-4"
          >
            <Zap size={16} />
            <span>Interactive AI Education</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white"
          >
            Understanding <span className="text-gradient">AI Inference</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-zinc-400 leading-relaxed max-w-2xl mx-auto"
          >
            A vivid, playful deep-dive into the core mechanics of artificial intelligence. 
            From weights to winners, see how machines think.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 pt-4"
          >
            <a 
              href="#playground" 
              className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:scale-105 transition-transform"
            >
              Start Playing
            </a>
            <a 
              href="#metaphors" 
              className="px-8 py-4 glass text-white font-bold rounded-2xl hover:bg-white/10 transition-colors"
            >
              Learn Concepts
            </a>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
        >
          <ArrowDown size={24} />
        </motion.div>
      </header>

      {/* Metaphors Section */}
      <section id="metaphors" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Concepts</h2>
          <p className="text-zinc-400 text-lg">Complex mechanics explained through playful metaphors.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metaphors.map((m, i) => (
            <MetaphorCard key={i} {...m} />
          ))}
        </div>
      </section>

      {/* Playground Section */}
      <Playground />

      {/* Step-by-Step Breakdown */}
      <StepByStep />

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center px-6">
        <div className="flex items-center justify-center gap-2 mb-4 text-zinc-500">
          <Brain size={20} />
          <span className="font-bold tracking-widest uppercase text-xs">AI Inference Visualizer</span>
        </div>
        <p className="text-zinc-600 text-sm">
          Built with React, Framer Motion, and Love for AI.
        </p>
      </footer>
    </div>
  );
}

export default App;
