import { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, ArrowLeft, Zap, X, Mic, Check } from 'lucide-react';
import { sendChatMessage, getChatHistory } from '../utils/api';
import { chatLimiter, checkRateLimit } from '../utils/rateLimiter';
import { motion } from 'framer-motion';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const ChatInterface = ({ problem, currentCode, showBackButton = true }) => {
    const [messages, setMessages] = useState([
        { role: 'model', content: "Hi! I'm your AI Coach. Ask me anything about this problem." }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Fetch history on problem change
    useEffect(() => {
        if (problem?.id) {
            getChatHistory(problem.id)
                .then(data => {
                    if (data.history && data.history.length > 0) {
                        setMessages(data.history);
                    } else {
                        // Reset to default greeting if no history
                        setMessages([
                            { role: 'model', content: "Hi! I'm your AI Coach. Ask me anything about this problem." }
                        ]);
                    }
                })
                .catch(err => console.error("Failed to load chat history", err));
        }
    }, [problem?.id]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const newMessages = [...messages, { role: 'user', content: input }];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        try {
            // Check rate limit before sending
            checkRateLimit(chatLimiter, 'chat message');

            const response = await sendChatMessage(
                newMessages,
                problem?.statement || 'General Coding',
                currentCode,
                problem?.id // Pass problem ID for persistence
            );

            // Append the AI response
            setMessages(prev => [...prev, { role: 'model', content: response.reply }]);

        } catch (error) {
            const errorMessage = error.message.includes('Rate limit')
                ? error.message
                : "Sorry, I couldn't reach the server.";
            setMessages(prev => [...prev, { role: 'model', content: errorMessage }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full relative bg-transparent">
            {/* Organic Header */}
            <div className="p-6 flex items-center justify-between z-10 bg-white/20 border-b border-white/40">
                {showBackButton ? (
                    <button
                        onClick={() => window.history.back()}
                        className="w-12 h-12 rounded-2xl bg-white border border-primary-50 flex items-center justify-center text-primary-950 shadow-sm hover:scale-110 active:scale-95 transition-all"
                    >
                        <ArrowLeft size={20} />
                    </button>
                ) : (
                    <div className="p-2 bg-primary-50 rounded-xl text-primary-500 shadow-sm border border-white">
                        <Bot size={20} />
                    </div>
                )}
                <h2 className="text-xl font-serif font-bold text-primary-950">AI Coach</h2>
                <div className="w-12 h-12 flex items-center justify-center">
                    <div className={`w-2 h-2 rounded-full ${isLoading ? 'bg-primary-500 animate-pulse' : 'bg-green-500'}`} />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide z-10">
                {messages.length < 2 && (
                    <div className="flex justify-center py-6">
                        <motion.div
                            animate={{
                                scale: [1, 1.05, 1],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                            className="relative w-32 h-32"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full blur-3xl opacity-20" />
                            <div className="relative w-full h-full bg-primary-500/10 backdrop-blur-md rounded-full border border-primary-200/30 flex items-center justify-center text-primary-500 overflow-hidden">
                                <Zap size={40} strokeWidth={1} className="animate-pulse" />
                            </div>
                        </motion.div>
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={idx}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        {msg.role === 'user' ? (
                            <div className="max-w-[85%] bg-primary-500 text-white p-4 rounded-3xl rounded-tr-sm shadow-lg shadow-primary-500/10">
                                <p className="text-sm font-medium leading-relaxed">{msg.content}</p>
                            </div>
                        ) : (
                            <div className="max-w-[85%] bg-white/80 p-5 rounded-3xl rounded-tl-sm border border-white shadow-sm">
                                <div className="text-primary-950 text-sm leading-relaxed font-medium">
                                    {renderMessageContent(msg.content)}
                                </div>
                            </div>
                        )}
                    </motion.div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white/40 p-4 rounded-2xl flex space-x-1.5 backdrop-blur-sm border border-white/60">
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Organic Footer Controls */}
            <div className="p-6 bg-white/40 backdrop-blur-md border-t border-white/60 z-20">
                <div className="relative flex items-center gap-3">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            className="w-full bg-white/60 border border-white rounded-2xl px-5 py-4 text-sm outline-none font-medium text-primary-950 placeholder:text-primary-900/30 focus:border-primary-200 transition-all shadow-inner"
                            placeholder="Enlighten me with your question..."
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleSend()}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                            className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-primary-500 text-white flex items-center justify-center shadow-lg shadow-primary-500/20 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                    <button className="w-12 h-12 rounded-2xl bg-white border border-primary-50 flex items-center justify-center text-primary-400 hover:text-primary-600 transition-all shadow-sm">
                        <Mic size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

// Render message content with simple code-block parsing (```lang\ncode```) and syntax highlighting
function renderMessageContent(text) {
    if (!text) return null;

    const parts = [];
    let lastIndex = 0;
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    let match;

    while ((match = codeBlockRegex.exec(text)) !== null) {
        const [full, lang, code] = match;
        const idx = match.index;
        if (idx > lastIndex) {
            parts.push(text.slice(lastIndex, idx));
        }
        parts.push(
            <div key={idx} className="mt-2 mb-2">
                <SyntaxHighlighter language={lang || 'text'} style={materialDark} customStyle={{ borderRadius: 8, padding: '12px' }}>
                    {code}
                </SyntaxHighlighter>
            </div>
        );
        lastIndex = idx + full.length;
    }

    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }

    // If no code blocks were found, render plain text
    if (parts.length === 0) return <div>{text}</div>;

    return parts.map((p, i) => typeof p === 'string' ? <div key={i} className="whitespace-pre-wrap">{p}</div> : <span key={i}>{p}</span>);
}

export default ChatInterface;
