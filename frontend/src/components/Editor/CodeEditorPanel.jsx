import React from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, Copy, Check } from 'lucide-react';

export default function CodeEditorPanel({
  code,
  setCode,
  language,
  setLanguage,
  onRun,
  isRunning,
  problem
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Consolidated Organic Light Theme
  const handleEditorDidMount = (editor, monaco) => {
    monaco.editor.defineTheme('organic-light', {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'comment', foreground: 'a1a1aa', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'f97316' },
        { token: 'identifier', foreground: '0c0a09' },
        { token: 'string', foreground: 'ea580c' },
        { token: 'number', foreground: 'c2410c' },
        { token: 'operator', foreground: '78716c' },
      ],
      colors: {
        'editor.background': '#ffffff',
        'editor.foreground': '#0c0a09',
        'editor.lineHighlightBackground': '#fff7ed',
        'editorLineNumber.foreground': '#fdba74',
        'editorLineNumber.activeForeground': '#f97316',
        'editor.selectionBackground': '#ffedd5',
        'editor.inactiveSelectionBackground': '#fff7ed',
      },
    });
    monaco.editor.setTheme('organic-light');
  };

  return (
    <div className="flex flex-col h-full relative bg-transparent">
      {/* Refined Toolbar - LIGHT FORCE */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-white/50 bg-white/40 backdrop-blur-md">
        <div className="flex items-center gap-6">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-transparent text-primary-900/40 text-[10px] font-bold uppercase tracking-widest outline-none cursor-pointer hover:text-primary-950 transition-colors"
          >
            <option value="python">Python 3.10</option>
            <option value="javascript">JavaScript ES6</option>
            <option value="java">Java 17</option>
            <option value="cpp">C++ 20</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopy}
            className="p-3 text-primary-300 hover:text-primary-600 hover:bg-primary-50 rounded-2xl transition-all"
            title="Copy Code"
          >
            {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
          </button>

          <button
            onClick={() => setCode(problem?.initialCode || '')}
            className="p-3 text-primary-300 hover:text-primary-600 hover:bg-primary-50 rounded-2xl transition-all"
            title="Reset Masterclass"
          >
            <RotateCcw size={18} />
          </button>

          <div className="w-px h-6 bg-primary-100 mx-3" />

          <button
            onClick={onRun}
            disabled={isRunning}
            className={`flex items-center gap-3 px-8 py-3 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 hover:from-primary-500 hover:to-primary-700 text-white text-xs font-bold transition-all shadow-lg shadow-primary-500/20 active:scale-95 ${isRunning ? 'opacity-50' : ''}`}
          >
            {isRunning ? (
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Play size={16} fill="currentColor" />
            )}
            <span className="tracking-widest">RUN SOLUTION</span>
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 relative bg-transparent/50">
        <Editor
          height="100%"
          language={language}
          value={code}
          onChange={(value) => setCode(value || '')}
          theme="organic-light"
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 16,
            fontFamily: "'JetBrains Mono', monospace",
            lineHeight: 28,
            padding: { top: 32, bottom: 32 },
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

        {/* Decorative corner glow */}
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary-400/5 rounded-full blur-[100px] pointer-events-none" />
      </div>

      {/* Status Bar */}
      <div className="h-10 bg-white/40 border-t border-white/50 flex items-center px-8 text-[10px] text-primary-900/40 font-bold uppercase tracking-widest gap-8">
        <div className="flex items-center gap-2.5">
          <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-amber-500 animate-pulse' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]'}`} />
          {isRunning ? 'Executing Logic...' : 'System Ready'}
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-6">
          <div>Ln 1, Col 1</div>
          <div className="w-px h-3 bg-primary-200" />
          <div>UTF-8 Encoding</div>
        </div>
      </div>
    </div>
  );
}