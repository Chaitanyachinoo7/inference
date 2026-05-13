import { motion } from 'motion/react';
import { Camera, Cpu, Layers, CheckCircle2, Search, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const steps = [
  {
    title: "Input Processing",
    icon: Camera,
    description: "The AI sees the world as a grid of numbers (pixels). Each color is converted into a numeric value between 0 and 255.",
    details: "Just like how we see colors, the computer 'reads' the intensity of Red, Green, and Blue for every single dot in the image.",
    color: "indigo"
  },
  {
    title: "Feature Extraction",
    icon: Search,
    description: "The first layers act like detectives looking for simple patterns: edges, curves, and textures.",
    details: "Weights and Biases act as filters. One filter might only care about vertical lines, while another looks for circles.",
    color: "pink"
  },
  {
    title: "Neural Layers",
    icon: Layers,
    description: "As data flows deeper, features combine. Curves become eyes, edges become whiskers.",
    details: "This is the 'Forward Pass'. Each layer passes its findings to the next, getting more abstract and complex.",
    color: "purple"
  },
  {
    title: "Activation",
    icon: Cpu,
    description: "Neurons decide whether to fire based on the 'Activation Function' (like ReLU).",
    details: "It's like a gatekeeper saying: 'Is this information important enough to pass on? If not, shut it down!'",
    color: "blue"
  },
  {
    title: "Final Output",
    icon: CheckCircle2,
    description: "The final layer calculates probabilities for different categories. The highest one wins!",
    details: "The result isn't just 'Cat'. It's 'I am 98% sure this is a Cat based on all the clues I gathered.'",
    color: "emerald"
  }
];

export const StepByStep = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="breakdown" className="py-24 px-6 bg-zinc-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Journey of a Prediction</h2>
          <p className="text-zinc-400">Follow the path an image takes through the brain of an AI.</p>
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
              <span className={`text-[10px] font-bold uppercase tracking-tighter ${
                activeStep === i ? 'text-indigo-400' : 'text-zinc-500'
              }`}>
                Step {i + 1}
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
                  <h3 className="text-2xl font-bold text-white">{steps[activeStep].title}</h3>
                  <p className="text-lg text-zinc-300 leading-relaxed">
                    {steps[activeStep].description}
                  </p>
                  <div className="p-4 bg-black/20 rounded-xl border border-white/5">
                    <p className="text-sm text-zinc-400 italic">
                      <span className="font-bold text-zinc-500 uppercase text-[10px] block mb-1">Deep Dive</span>
                      {steps[activeStep].details}
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}
          
          {/* Animated Background Element */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className={`absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl bg-${steps[activeStep].color}-500`}
          />
        </motion.div>
      </div>
    </section>
  );
};
