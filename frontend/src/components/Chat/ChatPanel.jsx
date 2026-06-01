import ChatInterface from '../ChatInterface';

export default function ChatPanel({ problem, currentCode, isCollapsed }) {
  return (
    <div className={`h-full transition-all duration-500 ${isCollapsed ? 'opacity-0 invisible scale-95' : 'opacity-100 visible scale-100'}`}>
      <ChatInterface problem={problem} currentCode={currentCode} showBackButton={false} />
    </div>
  );
}