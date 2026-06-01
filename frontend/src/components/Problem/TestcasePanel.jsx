import { useState } from 'react';
import { Plus, X } from 'lucide-react';

export default function TestcasePanel({ problem }) {
    const [customTests, setCustomTests] = useState([]);
    const [showAddTest, setShowAddTest] = useState(false);
    const [newTestInput, setNewTestInput] = useState('');

    const defaultTestCases = problem?.testCases || [
        { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
        { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
        { input: 'nums = [3,3], target = 6', output: '[0,1]' }
    ];

    const addCustomTest = () => {
        if (newTestInput.trim()) {
            setCustomTests([...customTests, { input: newTestInput, output: '' }]);
            setNewTestInput('');
            setShowAddTest(false);
        }
    };

    const removeCustomTest = (index) => {
        setCustomTests(customTests.filter((_, i) => i !== index));
    };

    return (
        <div className="h-full flex flex-col bg-[#1a1a1a] text-gray-200">
            {/* Test Cases List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {/* Default Test Cases */}
                {defaultTestCases.map((testCase, index) => (
                    <div
                        key={`default-${index}`}
                        className="bg-[#262626] rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-colors"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-gray-400">Case {index + 1}</span>
                        </div>
                        <div className="space-y-2">
                            <div>
                                <div className="text-xs text-gray-500 mb-1">Input:</div>
                                <div className="font-mono text-sm bg-[#1a1a1a] p-2 rounded border border-gray-700">
                                    {testCase.input}
                                </div>
                            </div>
                            {testCase.output && (
                                <div>
                                    <div className="text-xs text-gray-500 mb-1">Expected Output:</div>
                                    <div className="font-mono text-sm bg-[#1a1a1a] p-2 rounded border border-gray-700">
                                        {testCase.output}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {/* Custom Test Cases */}
                {customTests.map((testCase, index) => (
                    <div
                        key={`custom-${index}`}
                        className="bg-[#262626] rounded-lg p-4 border border-orange-500/30 hover:border-orange-500/50 transition-colors"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-orange-400">Custom Case {index + 1}</span>
                            <button
                                onClick={() => removeCustomTest(index)}
                                className="text-gray-500 hover:text-red-400 transition-colors"
                            >
                                <X size={14} />
                            </button>
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 mb-1">Input:</div>
                            <div className="font-mono text-sm bg-[#1a1a1a] p-2 rounded border border-gray-700">
                                {testCase.input}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Add Test Case Form */}
                {showAddTest && (
                    <div className="bg-[#262626] rounded-lg p-4 border border-orange-500/50">
                        <div className="text-xs text-gray-400 mb-2">New Test Input:</div>
                        <textarea
                            value={newTestInput}
                            onChange={(e) => setNewTestInput(e.target.value)}
                            placeholder="nums = [1,2,3], target = 5"
                            className="w-full bg-[#1a1a1a] text-gray-200 font-mono text-sm p-2 rounded border border-gray-700 focus:border-orange-500 focus:outline-none resize-none"
                            rows={3}
                        />
                        <div className="flex gap-2 mt-3">
                            <button
                                onClick={addCustomTest}
                                className="px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold rounded transition-colors"
                            >
                                Add
                            </button>
                            <button
                                onClick={() => {
                                    setShowAddTest(false);
                                    setNewTestInput('');
                                }}
                                className="px-4 py-1.5 bg-gray-700 hover:bg-gray-600 text-white text-xs font-semibold rounded transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Add Test Button */}
            {!showAddTest && (
                <div className="p-4 border-t border-gray-700">
                    <button
                        onClick={() => setShowAddTest(true)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#262626] hover:bg-[#2a2a2a] text-gray-300 text-sm font-semibold rounded border border-gray-700 hover:border-gray-600 transition-colors"
                    >
                        <Plus size={16} />
                        Add Test Case
                    </button>
                </div>
            )}
        </div>
    );
}
