import { Heart, Mail, Twitter, Github } from 'lucide-react';
import { Zap } from 'lucide-react'; // Added Zap import

export default function Footer() {
  return (
    <footer className="mt-20 py-12 border-t border-primary-50">
      <div className="max-w-[1600px] mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500">
            <Zap size={22} />
          </div>
          <div>
            <h4 className="font-serif text-xl font-bold text-primary-900">AI Coach Pro</h4>
            <p className="text-sm text-primary-900/40 font-medium">Elevating your technical masterclass.</p>
          </div>
        </div>

        <div className="hidden md:flex justify-center gap-10">
          <a href="/workspace" className="text-primary-900/60 hover:text-primary-950 font-bold text-sm transition-colors">Workspace</a>
          <a href="/practice" className="text-primary-900/60 hover:text-primary-950 font-bold text-sm transition-colors">Practice</a>
          <a href="/leaderboard" className="text-primary-900/60 hover:text-primary-950 font-bold text-sm transition-colors">Leaderboard</a>
        </div>

        <div className="flex justify-end items-center gap-6">
          <a href="mailto:support@example.com" className="text-primary-900/40 hover:text-primary-900 transition-colors"><Mail size={20} /></a>
          <a href="#" className="text-primary-900/40 hover:text-primary-900 transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-primary-900/40 hover:text-primary-900 transition-colors"><Github size={20} /></a>
        </div>
      </div>

      <div className="mt-12 pt-8 text-center text-sm text-primary-900/30 font-bold uppercase tracking-[0.2em]">
        <span>Made with <Heart className="inline-block align-text-bottom text-primary-400" size={14} fill="currentColor" /> by the AI Coach team.</span>
      </div>
    </footer>
  );
}
