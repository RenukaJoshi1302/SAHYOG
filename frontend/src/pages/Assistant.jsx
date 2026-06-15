import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Loader2, Trash2, Plus, Leaf, MessageSquare, Sparkles, User } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

const QUICK_PROMPTS = [
  'What crops should I grow this Kharif season?',
  'How to treat fungal disease in tomatoes?',
  'Best fertilizer for sugarcane?',
  'When should I irrigate wheat crop?',
  'How to improve soil quality in black cotton soil?',
  'Pest control for cotton crop without chemicals?',
];

function MessageBubble({ msg, index }) {
  const isUser = msg.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
        isUser
          ? 'bg-gradient-to-br from-earth-500 to-earth-600'
          : 'bg-gradient-to-br from-sage-500 to-sage-700'
      }`}>
        {isUser ? <User className="w-4 h-4 text-white" /> : <Leaf className="w-4 h-4 text-white" />}
      </div>
      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-sage-600/30 border border-sage-500/30 text-white rounded-tr-sm'
            : 'glass border border-sage-900/30 text-gray-200 rounded-tl-sm'
        }`}>
          <p className="whitespace-pre-wrap">{msg.content}</p>
        </div>
        {msg.timestamp && (
          <span className="text-xs text-gray-600 px-1">
            {new Date(msg.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sage-500 to-sage-700 flex items-center justify-center flex-shrink-0">
        <Leaf className="w-4 h-4 text-white" />
      </div>
      <div className="glass border border-sage-900/30 px-4 py-3 rounded-2xl rounded-tl-sm">
        <div className="flex gap-1.5 items-center h-4">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-sage-400 rounded-full"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Assistant() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [showSessions, setShowSessions] = useState(false);
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, loading]);

  useEffect(() => {
    loadSessions();
    // Welcome message
    setMessages([{
      role: 'assistant',
      content: 'Namaste! 🌱 I\'m SAHYOG AI, your smart farming assistant for Maharashtra.\n\nI can help you with:\n• Crop disease identification & treatment\n• Fertilizer and pesticide recommendations\n• Seasonal crop planning\n• Weather-based farming advice\n• Mandi price analysis\n\nWhat farming question can I help you with today?',
      timestamp: new Date()
    }]);
  }, []);

  const loadSessions = async () => {
    try {
      const { data } = await api.get('/assistant/history');
      setSessions(data.sessions);
    } catch {}
  };

  const sendMessage = async (text = input) => {
    const msg = text.trim();
    if (!msg || loading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: msg, timestamp: new Date() }]);
    setLoading(true);

    try {
      const { data } = await api.post('/assistant/chat', {
        message: msg,
        sessionId
      });
      setSessionId(data.sessionId);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      }]);
      loadSessions();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to get response');
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
      inputRef.current?.focus({ preventScroll: true });
    }
  };

  const startNewChat = () => {
    setMessages([{
      role: 'assistant',
      content: 'Starting a new conversation! What would you like to know about farming today? 🌾',
      timestamp: new Date()
    }]);
    setSessionId(null);
    setInput('');
    setShowSessions(false);
  };

  const loadSession = async (sid) => {
    try {
      const { data } = await api.get(`/assistant/session/${sid}`);
      setMessages(data.session.messages.map(m => ({ ...m, timestamp: m.timestamp || new Date() })));
      setSessionId(sid);
      setShowSessions(false);
    } catch { toast.error('Failed to load conversation'); }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="pt-16 h-screen flex flex-col">
      <div className="flex flex-1 overflow-hidden max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-4 gap-6">

        {/* Sidebar */}
        <div className="hidden lg:flex flex-col w-72 flex-shrink-0 gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-sage-500 to-sage-700 rounded-xl flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-semibold text-white">{t('assistant.title')}</span>
            </div>
            <button onClick={startNewChat} className="w-8 h-8 flex items-center justify-center rounded-lg glass-light hover:bg-sage-500/10 transition-colors" title={t('assistant.newChat')}>
              <Plus className="w-4 h-4 text-sage-400" />
            </button>
          </div>

          {/* Quick Prompts */}
          <div className="glass rounded-2xl p-4 border border-sage-900/30">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">{t('assistant.quickPrompts')}</p>
            <div className="space-y-1.5">
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(prompt)}
                  disabled={loading}
                  className="w-full text-left text-xs text-gray-400 hover:text-white py-2 px-3 rounded-lg hover:bg-sage-500/10 transition-colors leading-relaxed disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Chat History */}
          {sessions.length > 0 && (
            <div className="glass rounded-2xl p-4 border border-sage-900/30 flex-1 overflow-hidden flex flex-col">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">{t('assistant.recentChats')}</p>
              <div className="space-y-1 overflow-y-auto chat-scroll flex-1">
                {sessions.map(s => (
                  <button
                    key={s.sessionId}
                    onClick={() => loadSession(s.sessionId)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-xs ${
                      s.sessionId === sessionId
                        ? 'bg-sage-500/15 text-sage-300 border border-sage-500/20'
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <MessageSquare className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="truncate font-medium">{s.topic || 'Conversation'}</p>
                        <p className="text-gray-600 mt-0.5">{s.messages?.length || 0} messages</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col glass rounded-2xl border border-sage-900/30 overflow-hidden">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-sage-900/30">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 bg-gradient-to-br from-sage-500 to-sage-700 rounded-xl flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-forest-800" />
              </div>
              <div>
                <p className="font-display font-semibold text-white text-sm">{t('assistant.subtitle')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={startNewChat} className="btn-ghost text-xs flex items-center gap-1.5 lg:hidden">
                <Plus className="w-3.5 h-3.5" /> {t('assistant.newChat')}
              </button>
              <button onClick={startNewChat} className="hidden lg:flex btn-ghost text-xs items-center gap-1.5">
                <Trash2 className="w-3.5 h-3.5" /> {t('assistant.clearChat')}
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={containerRef} className="flex-1 overflow-y-auto chat-scroll p-5 space-y-4">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <MessageBubble key={i} msg={msg} index={i} />
              ))}
              {loading && (
                <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <TypingIndicator />
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Mobile Quick Prompts */}
          <div className="lg:hidden px-4 py-2 border-t border-sage-900/20">
            <div className="flex gap-2 overflow-x-auto pb-1 hide-scroll">
              {QUICK_PROMPTS.slice(0, 4).map((p, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(p)}
                  disabled={loading}
                  className="flex-shrink-0 text-xs bg-sage-900/40 hover:bg-sage-500/15 text-gray-400 hover:text-sage-300 border border-sage-900/40 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap disabled:opacity-50"
                >
                  {p.length > 30 ? p.slice(0, 28) + '...' : p}
                </button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="px-4 pb-4 pt-2 border-t border-sage-900/30">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t('assistant.placeholder')}
                  rows={1}
                  className="input-field resize-none pr-4 py-3.5 text-sm leading-relaxed min-h-[50px] max-h-32"
                  style={{ height: 'auto', minHeight: '50px' }}
                  onInput={e => {
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px';
                  }}
                  disabled={loading}
                />
              </div>
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="w-12 h-12 bg-sage-500 hover:bg-sage-400 disabled:bg-sage-800 disabled:text-gray-600 text-white rounded-xl flex items-center justify-center transition-all duration-200 hover:shadow-lg hover:shadow-sage-500/25 flex-shrink-0"
              >
                {loading
                  ? <Loader2 className="w-5 h-5 animate-spin" />
                  : <Send className="w-5 h-5" />
                }
              </button>
            </div>
            <p className="text-xs text-gray-700 mt-2 text-center">
              <Sparkles className="w-3 h-3 inline mr-1" />
              {t('assistant.footerHint')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
