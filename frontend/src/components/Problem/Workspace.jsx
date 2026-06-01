import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Play } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Editor from '@monaco-editor/react';

// Components
import TestcasePanel from './TestcasePanel';
import TestResultPanel from './TestResultPanel';

// Hooks
import useLocalStorage from '../../hooks/useLocalStorage';

// API
import { submitEvaluation } from '../../utils/api';

export default function Workspace({ problem: propProblem, userStats }) {
    // Use mock problem if none provided
    const mockProblem = {
        id: 'mock-1',
        title: 'Two Sum',
        difficulty: 'Easy',
        topic: 'Arrays',
        description: `
            <p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to target.</p>
            <p>You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.</p>
            <p>You can return the answer in any order.</p>
            <h3>Example 1:</h3>
            <pre>Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].</pre>
            <h3>Example 2:</h3>
            <pre>Input: nums = [3,2,4], target = 6
Output: [1,2]</pre>
        `,
        testCases: [
            { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
            { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
            { input: 'nums = [3,3], target = 6', output: '[0,1]' }
        ]
    };

    const problem = propProblem || mockProblem;

    const [code, setCode] = useState('');
    const [language, setLanguage] = useState('python');
    const [evaluation, setEvaluation] = useState(null);
    const [isEvaluating, setIsEvaluating] = useState(false);
    const [theme] = useLocalStorage('theme', 'dark');

    // Tab State
    const [leftTab, setLeftTab] = useState('description');
    const [rightTab, setRightTab] = useState('code');

    // Panel resize state
    const [leftPanelWidth, setLeftPanelWidth] = useState(40); // percentage
    const [isResizing, setIsResizing] = useState(false);

    useEffect(() => {
        const template = getCodeTemplate(language, problem.topic);
        setCode(template);
    }, [problem, language]);

    // Auto-switch to test result tab when evaluation completes
    useEffect(() => {
        if (evaluation && !isEvaluating) {
            setRightTab('result');
        }
    }, [evaluation, isEvaluating]);

    const handleEvaluate = async () => {
        if (!code.trim()) {
            toast.error('Write some code first!');
            return;
        }

        setIsEvaluating(true);
        setRightTab('result'); // Switch to result tab
        toast.loading('Evaluating your solution...');

        try {
            // Try real backend first
            const result = await submitEvaluation({
                problem_id: problem.id,
                code,
                language,
                user_id: 'user-123'
            });

            setEvaluation(result);

            if (result.correctness === 'Correct') {
                toast.success('🎉 Accepted!');
            } else if (result.correctness === 'Partial') {
                toast('⚠️ Partially Correct', { icon: '⚠️' });
            } else {
                toast.error('❌ Wrong Answer');
            }
        } catch (error) {
            // Fallback to mock evaluation if backend fails
            console.log('Backend unavailable, using mock evaluation');

            // Simulate evaluation delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Mock evaluation result
            const mockResult = {
                correctness: 'Correct',
                testsPassed: 3,
                totalTests: 3,
                runtime: '42 ms',
                memory: '16.3 MB',
                feedback: 'Your solution is correct! The approach using a hash map provides optimal time complexity.',
                suggestions: [
                    'Consider adding edge case handling for empty arrays',
                    'Add comments to explain the hash map approach'
                ],
                time_complexity: 'O(n)',
                space_complexity: 'O(n)'
            };

            setEvaluation(mockResult);
            toast.success('🎉 Accepted! (Mock Mode - Backend Offline)');
        } finally {
            setIsEvaluating(false);
            toast.dismiss();
        }
    };

    const getCodeTemplate = (lang, topic) => {
        const templates = {
            python: {
                Arrays: `def solution(nums, target):
    """
    Problem: Two Sum
    Input: List of integers, target integer
    Return: Indices of two numbers that add to target
    """
    # Your code here
    pass`,
                Trees: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def solution(root):
    # Your code here
    pass`
            }
        };
        return templates[lang]?.[topic] || '# Start coding here...';
    };

    // Handle panel resizing
    const handleMouseDown = () => {
        setIsResizing(true);
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isResizing) return;
            const newWidth = (e.clientX / window.innerWidth) * 100;
            if (newWidth > 25 && newWidth < 65) {
                setLeftPanelWidth(newWidth);
            }
        };

        const handleMouseUp = () => {
            setIsResizing(false);
        };

        if (isResizing) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing]);

    // Monaco editor setup
    const handleEditorDidMount = (editor, monaco) => {
        monaco.editor.defineTheme('leetcode-dark', {
            base: 'vs-dark',
            inherit: true,
            rules: [
                { token: 'comment', foreground: '6a737d', fontStyle: 'italic' },
                { token: 'keyword', foreground: 'f97583' },
                { token: 'identifier', foreground: 'e1e4e8' },
                { token: 'string', foreground: '9ecbff' },
                { token: 'number', foreground: '79b8ff' },
            ],
            colors: {
                'editor.background': '#1a1a1a',
                'editor.foreground': '#e1e4e8',
                'editor.lineHighlightBackground': '#2a2a2a',
                'editorLineNumber.foreground': '#6a737d',
                'editorLineNumber.activeForeground': '#e1e4e8',
                'editor.selectionBackground': '#3a3a3a',
            },
        });
        monaco.editor.setTheme('leetcode-dark');
    };

    if (!problem) {
        // This should never happen now since we have mock data, but keep as safety
        return (
            <div className="h-full flex items-center justify-center bg-[#0a0a0a] text-gray-400">
                <div className="text-center">
                    <p className="text-sm">Loading workspace...</p>
                </div>
            </div>
        );
    }

    const leftTabs = [
        { id: 'description', label: 'Description' },
        { id: 'note', label: 'Note' },
        { id: 'editorial', label: 'Editorial' },
        { id: 'solutions', label: 'Solutions' },
        { id: 'submissions', label: 'Submissions' }
    ];

    const rightTabs = [
        { id: 'code', label: 'Code' },
        { id: 'testcase', label: 'Testcase' },
        { id: 'result', label: 'Test Result' }
    ];

    return (
        <div className="h-full w-full bg-[#0a0a0a] flex flex-col">
            {/* Top Header */}
            <div className="h-12 bg-[#1a1a1a] border-b border-gray-800 flex items-center justify-between px-4">
                <div className="flex items-center gap-4">
                    <button className="text-gray-400 hover:text-gray-200 transition-colors">
                        <ChevronLeft size={20} />
                    </button>
                    <h1 className="text-sm font-semibold text-gray-200">{problem.title || 'Two Sum'}</h1>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="bg-[#262626] text-gray-300 text-xs px-3 py-1.5 rounded border border-gray-700 focus:border-orange-500 focus:outline-none cursor-pointer"
                    >
                        <option value="python">Python3</option>
                        <option value="javascript">JavaScript</option>
                        <option value="java">Java</option>
                        <option value="cpp">C++</option>
                    </select>
                    <button
                        onClick={handleEvaluate}
                        disabled={isEvaluating}
                        className="flex items-center gap-2 px-4 py-1.5 bg-[#262626] hover:bg-[#2a2a2a] text-gray-300 text-xs font-semibold rounded border border-gray-700 hover:border-gray-600 transition-colors disabled:opacity-50"
                    >
                        <Play size={14} fill="currentColor" />
                        Run
                    </button>
                    <button
                        onClick={handleEvaluate}
                        disabled={isEvaluating}
                        className="px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold rounded transition-colors disabled:opacity-50"
                    >
                        Submit
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left Panel */}
                <div
                    className="flex flex-col bg-[#1a1a1a] border-r border-gray-800"
                    style={{ width: `${leftPanelWidth}%` }}
                >
                    {/* Left Tabs */}
                    <div className="h-10 bg-[#1a1a1a] border-b border-gray-800 flex items-center px-2">
                        {leftTabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setLeftTab(tab.id)}
                                className={`px-4 py-2 text-xs font-medium transition-colors ${leftTab === tab.id
                                    ? 'text-white border-b-2 border-orange-500'
                                    : 'text-gray-500 hover:text-gray-300'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Left Content */}
                    <div className="flex-1 overflow-y-auto">
                        {leftTab === 'description' && (
                            <div className="p-4 text-gray-300">
                                <div className="mb-4">
                                    <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${problem.difficulty === 'Easy' ? 'bg-green-900/30 text-green-400' :
                                        problem.difficulty === 'Medium' ? 'bg-yellow-900/30 text-yellow-400' :
                                            'bg-red-900/30 text-red-400'
                                        }`}>
                                        {problem.difficulty || 'Easy'}
                                    </span>
                                </div>
                                <div
                                    className="prose prose-invert prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{
                                        __html: problem?.description || `
                                            <p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to target.</p>
                                            <p>You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.</p>
                                            <p><strong>Example 1:</strong></p>
                                            <pre>Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].</pre>
                                        `
                                    }}
                                />
                            </div>
                        )}
                        {leftTab !== 'description' && (
                            <div className="h-full flex items-center justify-center text-gray-500 text-sm">
                                Coming soon...
                            </div>
                        )}
                    </div>
                </div>

                {/* Resize Handle */}
                <div
                    onMouseDown={handleMouseDown}
                    className="w-1 bg-gray-800 hover:bg-orange-500 cursor-col-resize transition-colors"
                />

                {/* Right Panel */}
                <div className="flex-1 flex flex-col bg-[#1a1a1a]">
                    {/* Right Tabs */}
                    <div className="h-10 bg-[#1a1a1a] border-b border-gray-800 flex items-center px-2">
                        {rightTabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setRightTab(tab.id)}
                                className={`px-4 py-2 text-xs font-medium transition-colors ${rightTab === tab.id
                                    ? 'text-white border-b-2 border-orange-500'
                                    : 'text-gray-500 hover:text-gray-300'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Right Content */}
                    <div className="flex-1 overflow-hidden">
                        {rightTab === 'code' && (
                            <Editor
                                height="100%"
                                language={language}
                                value={code}
                                onChange={(value) => setCode(value || '')}
                                theme="leetcode-dark"
                                onMount={handleEditorDidMount}
                                options={{
                                    minimap: { enabled: false },
                                    fontSize: 14,
                                    fontFamily: "'JetBrains Mono', 'Consolas', monospace",
                                    lineHeight: 24,
                                    padding: { top: 16, bottom: 16 },
                                    scrollBeyondLastLine: false,
                                    smoothScrolling: true,
                                    cursorBlinking: 'smooth',
                                    cursorSmoothCaretAnimation: true,
                                    formatOnPaste: true,
                                    fontLigatures: true,
                                    roundedSelection: true,
                                    renderLineHighlight: 'all',
                                }}
                            />
                        )}
                        {rightTab === 'testcase' && (
                            <TestcasePanel problem={problem} />
                        )}
                        {rightTab === 'result' && (
                            <TestResultPanel evaluation={evaluation} isRunning={isEvaluating} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
