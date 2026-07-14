import { useState, useEffect } from 'react';
import { Loader2, Trash2, CheckCircle, Circle } from 'lucide-react';

interface Message {
  id: number;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/messages');
      if (!res.ok) throw new Error('Failed to fetch messages');
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error('Error fetching messages:', err);
      setError('Failed to load messages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleToggleRead = async (id: number, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_read: !currentStatus }),
      });
      if (!res.ok) throw new Error('Failed to update message');
      setMessages(messages.map(m => m.id === id ? { ...m, is_read: !currentStatus } : m));
    } catch (err) {
      console.error('Error updating message status:', err);
      setError('Failed to update message status.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this message permanently?')) return;
    try {
      const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete message');
      setMessages(messages.filter(m => m.id !== id));
    } catch (err) {
      console.error('Error deleting message:', err);
      setError('Failed to delete message.');
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold">Inbox</h1>
        <p className="text-gray-400 mt-2">Manage contact form submissions</p>
      </div>
      
      {error && <div className="mb-6 text-red-400 text-sm bg-red-900/20 py-3 px-4 rounded-xl border border-red-500/20">{error}</div>}

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[var(--color-brand-purple-light)]" /></div>
      ) : messages.length === 0 ? (
        <div className="glass-panel p-12 rounded-[32px] text-center border border-white/10">
          <p className="text-gray-400 text-lg">No messages yet.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`glass-panel p-6 rounded-[24px] border transition-all duration-300 flex flex-col md:flex-row gap-6 ${
                msg.is_read ? 'border-white/5 opacity-80' : 'border-[var(--color-brand-purple-light)]/40 shadow-[0_0_15px_rgba(155,93,229,0.1)]'
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-white">{msg.name}</h3>
                  <span className="text-sm text-[var(--color-brand-purple-light)] bg-[var(--color-brand-purple)]/10 px-3 py-1 rounded-full">{msg.email}</span>
                  {!msg.is_read && <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-brand-purple-light)] ml-2 animate-pulse" />}
                </div>
                <p className="text-gray-300 font-light whitespace-pre-wrap leading-relaxed">
                  {msg.message}
                </p>
                <span className="text-xs text-gray-500 mt-4 block">
                  {new Date(msg.created_at).toLocaleString()}
                </span>
              </div>
              
              <div className="flex md:flex-col justify-end gap-3 shrink-0">
                <button 
                  onClick={() => handleToggleRead(msg.id, msg.is_read)}
                  className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                    msg.is_read ? 'border-white/10 hover:bg-white/10' : 'border-[var(--color-brand-purple)]/50 bg-[var(--color-brand-purple)]/20 text-white hover:bg-[var(--color-brand-purple)]/40'
                  }`}
                >
                  {msg.is_read ? <CheckCircle className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                  {msg.is_read ? 'Mark Unread' : 'Mark Read'}
                </button>
                <button 
                  onClick={() => handleDelete(msg.id)}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-red-500/20 text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
