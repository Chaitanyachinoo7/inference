import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface MetaphorCardProps {
  title: string;
  concept: string;
  description: string;
  icon: LucideIcon;
  metaphor: string;
  color: string;
}

export const MetaphorCard = ({ title, concept, description, icon: Icon, metaphor, color }: MetaphorCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass p-6 rounded-2xl relative overflow-hidden group"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity bg-${color}-500`} />
      
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-400`}>
          <Icon size={24} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">{concept}</p>
        </div>
      </div>

      <p className="text-zinc-400 text-sm leading-relaxed mb-4">
        {description}
      </p>

      <div className="pt-4 border-t border-white/5">
        <p className="text-xs font-bold text-zinc-500 uppercase mb-2">The Metaphor</p>
        <p className="text-sm italic text-zinc-300">
          "{metaphor}"
        </p>
      </div>
    </motion.div>
  );
};
