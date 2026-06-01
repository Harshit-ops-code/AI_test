import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Code2, Layers, Play } from 'lucide-react';

export default function ProblemSelector({ onSelectProblem }) {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Medium');
  const [isTopicOpen, setIsTopicOpen] = useState(false);
  const [isDifficultyOpen, setIsDifficultyOpen] = useState(false);

  const topics = [
    'Arrays', 'Strings', 'Linked Lists', 'Trees',
    'Dynamic Programming', 'Graphs', 'Sorting', 'Searching'
  ];

  const difficulties = ['Easy', 'Medium', 'Hard'];

  const handleSelect = () => {
    if (selectedTopic) {
      onSelectProblem(selectedTopic, selectedDifficulty);
    }
  };

  const Dropdown = ({ label, value, options, isOpen, setIsOpen, onSelect, icon: Icon }) => (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-6 py-4 glass-input hover:border-primary-400 transition-all text-left group bg-white shadow-sm rounded-2xl ${isOpen ? 'ring-2 ring-primary-100 border-primary-400' : 'border-primary-50'}`}
      >
        <div className="flex items-center gap-4">
          {Icon && <Icon size={20} className={`text-primary-300 group-hover:text-primary-500 transition-colors ${isOpen ? 'text-primary-500' : ''}`} />}
          <span className={!value ? 'text-primary-900/40 font-medium' : 'text-primary-900 font-bold'}>
            {value || label}
          </span>
        </div>
        <ChevronDown
          size={20}
          className={`text-primary-300 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary-500' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 8 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 p-3 bg-white z-50 max-h-72 overflow-y-auto scrollbar-hide rounded-[2rem] border border-primary-50 shadow-2xl shadow-primary-500/10"
          >
            {options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onSelect(option);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3.5 rounded-xl transition-all text-sm font-bold ${value === option
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-primary-900/60 hover:bg-primary-50/50 hover:text-primary-950'
                  }`}
              >
                {option}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="glass-panel p-10 relative z-10 overflow-visible bg-white/40 border-white/80 rounded-[3rem] shadow-xl shadow-primary-500/5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end relative z-10">
        <div className="relative">
          <label className="text-[10px] text-primary-900/40 mb-3 ml-2 block font-bold uppercase tracking-widest">Expertise Topic</label>
          <Dropdown
            label="Select Module..."
            value={selectedTopic}
            options={topics}
            isOpen={isTopicOpen}
            setIsOpen={(val) => {
              setIsTopicOpen(val);
              if (val) setIsDifficultyOpen(false);
            }}
            onSelect={setSelectedTopic}
            icon={Code2}
          />
        </div>

        <div className="relative">
          <label className="text-[10px] text-primary-900/40 mb-3 ml-2 block font-bold uppercase tracking-widest">Mastery Level</label>
          <Dropdown
            label="Select Level..."
            value={selectedDifficulty}
            options={difficulties}
            isOpen={isDifficultyOpen}
            setIsOpen={(val) => {
              setIsDifficultyOpen(val);
              if (val) setIsTopicOpen(false);
            }}
            onSelect={setSelectedDifficulty}
            icon={Layers}
          />
        </div>

        <button
          onClick={handleSelect}
          disabled={!selectedTopic}
          className={`h-16 btn-primary flex items-center justify-center gap-3 transition-all duration-500 ${!selectedTopic ? 'opacity-30 grayscale' : 'shadow-primary-500/30 scale-[1.02]'
            }`}
        >
          <Play size={20} fill="currentColor" />
          <span className="font-bold tracking-widest">COMMENCE MODULE</span>
        </button>
      </div>

      {!selectedTopic && (
        <div className="mt-8 flex items-center justify-center p-4 rounded-2xl bg-white border border-primary-50 mx-auto max-w-sm shadow-sm animate-pulse">
          <div className="w-2.5 h-2.5 rounded-full bg-primary-400 mr-3 shadow-[0_0_10px_rgba(251,146,60,0.5)]" />
          <p className="text-xs text-primary-900/50 font-bold uppercase tracking-tighter">
            Waiting for module selection...
          </p>
        </div>
      )}
    </div>
  );
}
