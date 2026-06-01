import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

class AIErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('AI Component Error:', error, errorInfo);
        this.setState({
            error,
            errorInfo
        });
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null
        });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex items-center justify-center min-h-[400px] p-8">
                    <div className="max-w-md w-full glass-panel rounded-2xl p-8 border border-destructive/30">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-full bg-destructive/20">
                                <AlertTriangle className="text-destructive" size={32} />
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-white font-display">
                                    AI Component Error
                                </h3>
                                <p className="text-sm text-gray-400">
                                    Something went wrong with the AI service
                                </p>
                            </div>
                        </div>

                        {this.state.error && (
                            <div className="mb-4 p-4 bg-void-900/50 rounded-lg border border-white/5">
                                <p className="text-xs font-mono text-red-400">
                                    {this.state.error.toString()}
                                </p>
                            </div>
                        )}

                        <div className="space-y-2 text-sm text-gray-300 mb-6">
                            <p>• Check your internet connection</p>
                            <p>• Verify the backend server is running</p>
                            <p>• API keys may be invalid or expired</p>
                        </div>

                        <button
                            onClick={this.handleReset}
                            className="w-full btn-cyber-primary rounded-xl p-3 flex items-center justify-center gap-2"
                        >
                            <RefreshCw size={18} />
                            Try Again
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default AIErrorBoundary;
