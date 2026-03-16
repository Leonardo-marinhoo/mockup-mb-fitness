import { useState } from 'react'
import { Send } from 'lucide-react'
import { CONVERSATIONS, PERSONAL_INFO } from '../../data/mockData'

export default function PersonalChat() {
  const [conversations, setConversations] = useState(CONVERSATIONS)
  const [activeId, setActiveId] = useState(CONVERSATIONS[0].id)
  const [input, setInput] = useState('')

  const active = conversations.find(c => c.id === activeId)!

  const timeLabel = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  }

  const send = () => {
    if (!input.trim()) return
    setConversations(prev => prev.map(c => {
      if (c.id !== activeId) return c
      return {
        ...c,
        lastMessage: input,
        lastMessageTime: new Date().toISOString(),
        messages: [...c.messages, { id: `m${Date.now()}`, fromId: 'p1', content: input, createdAt: new Date().toISOString() }],
      }
    }))
    setInput('')
  }

  return (
    <div className="flex h-full">
      {/* Conversation list */}
      <div className="w-72 shrink-0 border-r border-zinc-800 flex flex-col bg-zinc-900/30">
        <div className="p-4 border-b border-zinc-800">
          <h2 className="text-base font-semibold text-white">Mensagens</h2>
          <p className="text-xs text-zinc-500 mt-0.5">{conversations.reduce((a, c) => a + c.unreadCount, 0)} não lidas</p>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {conversations.map(conv => (
            <button
              key={conv.id}
              onClick={() => {
                setActiveId(conv.id)
                setConversations(prev => prev.map(c => c.id === conv.id ? { ...c, unreadCount: 0 } : c))
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${activeId === conv.id ? 'bg-zinc-800 border-r-2 border-brand-500' : 'hover:bg-zinc-800/50'}`}
            >
              <div className="relative shrink-0">
                <img src={conv.participantAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white truncate">{conv.participantName}</p>
                  {conv.unreadCount > 0 && (
                    <span className="w-5 h-5 bg-brand-500 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-500 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Message thread */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="h-14 border-b border-zinc-800 px-4 flex items-center gap-3 bg-zinc-900/20">
          <img src={active.participantAvatar} alt="" className="w-8 h-8 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold text-white">{active.participantName}</p>
            <p className="text-xs text-brand-400">● Online</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {active.messages.map(msg => {
            const isPersonal = msg.fromId === 'p1'
            return (
              <div key={msg.id} className={`flex gap-2.5 ${isPersonal ? 'flex-row-reverse' : ''}`}>
                <img
                  src={isPersonal ? PERSONAL_INFO.avatar : active.participantAvatar}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <div className={`max-w-[70%] ${isPersonal ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed
                    ${isPersonal
                      ? 'bg-brand-500 text-white rounded-tr-sm'
                      : 'bg-zinc-800 text-zinc-200 rounded-tl-sm'
                    }`}>
                    {msg.content}
                  </div>
                  <span className="text-xs text-zinc-600">{timeLabel(msg.createdAt)}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Input */}
        <div className="border-t border-zinc-800 p-4">
          <div className="flex gap-3">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Digite uma mensagem..."
              className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
            />
            <button
              onClick={send}
              disabled={!input.trim()}
              className="w-10 h-10 bg-brand-500 hover:bg-brand-600 disabled:bg-zinc-700 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-colors"
            >
              <Send size={16} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
