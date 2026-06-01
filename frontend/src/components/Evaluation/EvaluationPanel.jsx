import EvaluationResult from '../EvaluationResult';

export default function EvaluationPanel({ evaluation }) {
  if (!evaluation) return null;
  return (
    <div className="bg-white/60 backdrop-blur-xl border border-white/80 p-8 rounded-[3rem] shadow-xl shadow-primary-500/5 relative overflow-hidden">
      <h3 className="text-xl font-serif font-bold text-primary-950 mb-8 flex items-center gap-3">
        <div className="w-2.5 h-2.5 rounded-full bg-primary-400" />
        Masterclass Performance Report
      </h3>
      <EvaluationResult result={evaluation} />
    </div>
  );
}