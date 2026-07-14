import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminPortfolioManager from './AdminPortfolioManager';
import AdminMessages from './AdminMessages';
import { LogOut, LayoutDashboard, Mail } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'messages'>('portfolio');
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Idempotent startup check to ensure tables exist
    fetch('/api/init-db', { method: 'POST' }).catch(console.error);

    // Fetch initial unread count
    const fetchUnreadCount = async () => {
      try {
        const res = await fetch('/api/messages/unread-count');
        if (res.ok) {
          const data = await res.json();
          setUnreadCount(data.count);
        }
      } catch (err) {
        console.error('Failed to fetch unread count:', err);
      }
    };
    fetchUnreadCount();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-dark)] text-white font-sans flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-black/40 border-b md:border-b-0 md:border-r border-white/10 p-6 flex flex-col glass-panel md:min-h-screen z-10 relative rounded-none md:rounded-r-[32px]">
        <div className="mb-10">
          <h2 className="text-2xl font-display font-bold tracking-tight">
            Admin<span className="text-[var(--color-brand-purple-light)]">Panel</span>
          </h2>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
              activeTab === 'portfolio'
                ? 'bg-[var(--color-brand-purple)]/20 text-white border border-[var(--color-brand-purple)]/30 shadow-inner'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Portfolio Projects
          </button>
          
          <button
            onClick={() => setActiveTab('messages')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 relative ${
              activeTab === 'messages'
                ? 'bg-[var(--color-brand-purple)]/20 text-white border border-[var(--color-brand-purple)]/30 shadow-inner'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Mail className="w-5 h-5" />
            Messages
            {unreadCount > 0 && (
              <span className="absolute right-3 bg-[var(--color-brand-purple-light)] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {unreadCount}
              </span>
            )}
          </button>
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 mt-auto rounded-xl font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto relative z-0">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'portfolio' ? <AdminPortfolioManager /> : <AdminMessages />}
        </div>
      </main>
    </div>
  );
}
