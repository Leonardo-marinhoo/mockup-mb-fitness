import { useMemo, useState } from 'react'
import { Heart, MessageCircle, UserPlus, UserCheck, Search } from 'lucide-react'
import { FEED_POSTS, FRIENDS_DATA, LOGGED_IN_ALUNO } from '../../data/mockData'
import type { FeedPost, Friend } from '../../types'

function PostCard({ post }: { post: FeedPost }) {
  const [liked, setLiked] = useState(post.liked)
  const [likes, setLikes] = useState(post.likes)
  const [showComments, setShowComments] = useState(false)

  const timeAgo = (iso: string) => {
    const diff = (new Date('2026-03-15').getTime() - new Date(iso).getTime()) / 1000 / 60
    if (diff < 60) return `${Math.round(diff)}min`
    if (diff < 1440) return `${Math.round(diff / 60)}h`
    return `${Math.round(diff / 1440)}d`
  }

  const toggle = () => {
    setLiked(v => !v)
    setLikes(n => liked ? n - 1 : n + 1)
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <div className="p-4 flex items-center gap-3">
        <img src={post.authorAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-white">{post.authorName}</p>
          <p className="text-xs text-zinc-500">{timeAgo(post.createdAt)} atrás</p>
        </div>
      </div>

      {post.image && <img src={post.image} alt="" className="w-full aspect-video object-cover" />}

      <div className="p-4 space-y-3">
        <p className="text-sm text-zinc-300 leading-relaxed">{post.content}</p>
        <div className="flex items-center gap-4 pt-1 border-t border-zinc-800">
          <button onClick={toggle} className={`flex items-center gap-1 text-sm ${liked ? 'text-red-400' : 'text-zinc-500 hover:text-red-400'}`}>
            <Heart size={16} className={liked ? 'fill-red-400' : ''} /> {likes}
          </button>
          <button onClick={() => setShowComments(v => !v)} className="flex items-center gap-1 text-sm text-zinc-500 hover:text-blue-400">
            <MessageCircle size={16} /> {post.comments.length}
          </button>
        </div>

        {showComments && (
          <div className="space-y-2">
            {post.comments.map(c => (
              <div key={c.id} className="flex gap-2">
                <img src={c.authorAvatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                <div className="bg-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-300">
                  <span className="font-semibold text-zinc-200">{c.authorName}: </span>{c.content}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function FriendCard({ friend, onToggle }: { friend: Friend; onToggle: (id: string) => void }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
      <img src={friend.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
      <div className="flex-1">
        <p className="text-sm font-semibold text-white">{friend.name}</p>
        <p className="text-xs text-zinc-500">Aluno MB Fitness</p>
      </div>
      <button
        onClick={() => onToggle(friend.id)}
        className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors
          ${friend.isFriend ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20'
            : friend.hasRequest ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
              : 'bg-zinc-800 text-zinc-300 border border-zinc-700 hover:text-white'}`}
      >
        {friend.isFriend ? <><UserCheck size={12} /> Amigos</>
          : friend.hasRequest ? <><UserPlus size={12} /> Aceitar</>
            : <><UserPlus size={12} /> Adicionar</>}
      </button>
    </div>
  )
}

export default function AlunoFeed() {
  const [friends, setFriends] = useState(FRIENDS_DATA)
  const [query, setQuery] = useState('')

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return FEED_POSTS
    return FEED_POSTS.filter(p =>
      p.authorName.toLowerCase().includes(q) ||
      p.content.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    )
  }, [query])

  const toggleFriend = (id: string) => {
    setFriends(prev => prev.map(f => {
      if (f.id !== id) return f
      if (f.hasRequest) return { ...f, hasRequest: false, isFriend: true }
      return { ...f, isFriend: !f.isFriend }
    }))
  }

  const topFriends = friends.filter(f => f.isFriend).length

  return (
    <div className="p-6 max-w-6xl">
      <div className="grid lg:grid-cols-[1fr,320px] gap-6 items-start">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Feed Social</h1>
            <p className="text-zinc-400 text-sm mt-1">Compartilhe conquistas e acompanhe a evolução da comunidade</p>
          </div>

          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Buscar posts, autores ou tags..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="space-y-4">
            {filteredPosts.map(post => <PostCard key={post.id} post={post} />)}
            {filteredPosts.length === 0 && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center text-sm text-zinc-500">
                Nenhum post encontrado para "{query}".
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-4 sticky top-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <img src={LOGGED_IN_ALUNO.avatar} alt="" className="w-11 h-11 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-white">{LOGGED_IN_ALUNO.name}</p>
                <p className="text-xs text-zinc-500">{topFriends} amigos fitness</p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Amigos & Conexões</h3>
            <div className="space-y-2">
              {friends.map(f => (
                <FriendCard key={f.id} friend={f} onToggle={toggleFriend} />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
