import { CheckCircle, XCircle, Clock, Zap } from 'lucide-react';

export default function TestResultPanel({ evaluation, isRunning }) {
    if (isRunning) {
        return (
            <div className="h-full flex items-center justify-center bg-[#1a1a1a] text-gray-200">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-gray-700 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm text-gray-400">Running test cases...</p>
                </div>
            </div>
        );
    }

    if (!evaluation) {
        return (
            <div className="h-full flex items-center justify-center bg-[#1a1a1a] text-gray-200">
                <div className="text-center text-gray-500">
                    <p className="text-sm">You must run your code first</p>
                </div>
            </div>
        );
    }

    const isCorrect = evaluation.correctness === 'Correct';
    const isPartial = evaluation.correctness === 'Partial';

    return (
        <div className="h-full flex flex-col bg-[#1a1a1a] text-gray-200 overflow-y-auto">
            {/* Result Header */}
            <div className={`p-4 border-b ${isCorrect ? 'bg-green-900/20 border-green-700/30' : isPartial ? 'bg-yellow-900/20 border-yellow-700/30' : 'bg-red-900/20 border-red-700/30'}`}>
                <div className="flex items-center gap-3">
                    {isCorrect ? (
                        <CheckCircle className="text-green-400" size={24} />
                    ) : (
                        <XCircle className={isPartial ? 'text-yellow-400' : 'text-red-400'} size={24} />
                    )}
                    <div>
                        <h3 className={`font-semibold ${isCorrect ? 'text-green-400' : isPartial ? 'text-yellow-400' : 'text-red-400'}`}>
                            {isCorrect ? 'Accepted' : isPartial ? 'Partially Correct' : 'Wrong Answer'}
                        </h3>
                        <p className="text-xs text-gray-400 mt-0.5">
                            {evaluation.testsPassed || 0} / {evaluation.totalTests || 3} test cases passed
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 p-4 border-b border-gray-700">
                <div className="bg-[#262626] rounded-lg p-3 border border-gray-700">
                    <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                        <Clock size={14} />
                        Runtime
                    </div>
                    <div className="text-white font-semibold">
                        {evaluation.runtime || '45 ms'}
                    </div>
                </div>
                <div className="bg-[#262626] rounded-lg p-3 border border-gray-700">
                    <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                        <Zap size={14} />
                        Memory
                    </div>
                    <div className="text-white font-semibold">
                        {evaluation.memory || '16.2 MB'}
                    </div>
                </div>
            </div>

            {/* Feedback */}
            <div className="flex-1 p-4 space-y-4">
                {evaluation.feedback && (
                    <div>
                        <h4 className="text-sm font-semibold text-gray-300 mb-2">Feedback</h4>
                        <div className="bg-[#262626] rounded-lg p-4 border border-gray-700">
                            <p className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap">
                                {evaluation.feedback}
                            </p>
                        </div>
                    </div>
                )}

                {evaluation.suggestions && evaluation.suggestions.length > 0 && (
                    <div>
                        <h4 className="text-sm font-semibold text-gray-300 mb-2">Suggestions</h4>
                        <div className="space-y-2">
                            {evaluation.suggestions.map((suggestion, index) => (
                                <div
                                    key={index}
                                    className="bg-[#262626] rounded-lg p-3 border border-gray-700"
                                >
                                    <p className="text-sm text-gray-400">{suggestion}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {evaluation.error && (
                    <div>
                        <h4 className="text-sm font-semibold text-red-400 mb-2">Error</h4>
                        <div className="bg-red-900/20 rounded-lg p-4 border border-red-700/30">
                            <pre className="text-xs text-red-300 font-mono whitespace-pre-wrap">
                                {evaluation.error}
                            </pre>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
