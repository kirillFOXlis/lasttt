import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { Mail, Send, X } from 'lucide-react';
import type { Profile } from '../lib/auth';

interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  read: boolean;
  created_at: string;
  sender?: Profile;
  receiver?: Profile;
}

export default function MessagesPage() {
  const { user, profile } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  useEffect(() => {
    if (!user) return;
    fetchMessages();
  }, [user]);

  async function fetchMessages() {
    setLoading(true);
    const { data } = await supabase
      .from('messages')
      .select('*, sender:profiles!messages_sender_id_fkey(id, email, full_name, role), receiver:profiles!messages_receiver_id_fkey(id, email, full_name, role)')
      .or(`sender_id.eq.${user!.id},receiver_id.eq.${user!.id}`)
      .order('created_at', { ascending: false });
    setMessages((data as Message[]) || []);

    // Mark unread messages as read
    const unread = (data as Message[])?.filter(m => m.receiver_id === user!.id && !m.read) || [];
    if (unread.length > 0) {
      await supabase.from('messages').update({ read: true }).in('id', unread.map(m => m.id));
    }
    setLoading(false);
  }

  async function handleReply(e: React.FormEvent) {
    e.preventDefault();
    if (!replyTo || !replyContent.trim()) return;
    setSendingReply(true);
    await supabase.from('messages').insert({
      sender_id: user!.id,
      receiver_id: replyTo.sender_id === user!.id ? replyTo.receiver_id : replyTo.sender_id,
      content: replyContent.trim(),
    });
    setSendingReply(false);
    setReplyTo(null);
    setReplyContent('');
    fetchMessages();
  }

  const otherPerson = (msg: Message) => {
    if (msg.sender_id === user!.id) return msg.receiver;
    return msg.sender;
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" /></div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Сообщения</h1>
        <p className="mt-2 text-gray-500">Ваша переписка с администрацией</p>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Mail className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-lg">У вас пока нет сообщений</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => {
            const isMine = msg.sender_id === user!.id;
            const other = otherPerson(msg);
            return (
              <div
                key={msg.id}
                className={`rounded-2xl p-5 border transition ${
                  isMine
                    ? 'bg-orange-50 border-orange-100 ml-8'
                    : `bg-white border-gray-100 mr-8 ${!msg.read ? 'ring-2 ring-orange-200' : ''}`
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0 ${
                    isMine ? 'bg-gradient-to-br from-gray-300 to-gray-400' : 'bg-gradient-to-br from-orange-400 to-orange-600'
                  }`}>
                    {(other?.full_name || other?.email || '?')[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900 text-sm">
                        {isMine ? 'Вы' : (other?.full_name || other?.email)}
                      </span>
                      <span className={`text-xs px-1.5 py-0.5 rounded ${other?.role === 'admin' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                        {other?.role === 'admin' ? 'Админ' : 'Пользователь'}
                      </span>
                      {!isMine && !msg.read && <span className="text-xs text-orange-600 font-medium">Новое</span>}
                      <span className="text-xs text-gray-400 ml-auto">
                        {new Date(msg.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
                <div className="mt-2 flex justify-end">
                  <button
                    onClick={() => { setReplyTo(msg); setReplyContent(''); }}
                    className="text-xs text-orange-600 hover:text-orange-700 font-medium inline-flex items-center gap-1 transition"
                  >
                    <Send className="w-3 h-3" /> Ответить
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Reply modal */}
      {replyTo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">Ответить</h3>
              <button onClick={() => setReplyTo(null)} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 transition"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6">
              <div className="mb-4 p-3 rounded-xl bg-gray-50 text-sm text-gray-600">
                <span className="font-medium text-gray-800">Исходное сообщение:</span> {replyTo.content}
              </div>
              <form onSubmit={handleReply}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Ваш ответ</label>
                <textarea
                  required
                  rows={4}
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="Введите ответ..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400 transition resize-none"
                />
                <div className="flex gap-3 mt-4">
                  <button type="button" onClick={() => setReplyTo(null)} className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition">Отмена</button>
                  <button type="submit" disabled={sendingReply} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-md hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-60 inline-flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" /> {sendingReply ? 'Отправляем...' : 'Отправить'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
