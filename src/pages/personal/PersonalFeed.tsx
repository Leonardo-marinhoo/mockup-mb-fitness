import { useState } from 'react'
import { Heart, MessageCircle, Tag } from 'lucide-react'
import { FEED_POSTS } from '../../data/mockData'
import type { FeedPost } from '../../types'

function PostCard({ post }: { post: FeedPost }) {
  const [liked, setLiked] = useState(post.liked)
  const [likes, setLikes] = useState(post.likes)
  const [showComments, setShowComments] = useState(false)

  const toggle = () => {
    setLiked(l => !l)
    setLikes(n => liked ? n - 1 : n + 1)
  }

  const timeAgo = (iso: string) => {
    const diff = (new Date('2026-03-15').getTime() - new Date(iso).getTime()) / 1000 / 60
    if (diff < 60) return `${Math.round(diff)}min`
    if (diff < 1440) return `${Math.round(diff / 60)}h`
    return `${Math.round(diff / 1440)}d`
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      {/* Author */}
      <div className="flex items-center gap-3 p-4">
        <img src={post.authorAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-white">{post.authorName}</p>
          <p className="text-xs text-zinc-500">{timeAgo(post.createdAt)} atrás</p>
        </div>
      </div>

      {/* Image */}
      {post.image && (
        <img src={post.image} alt="" className="w-full aspect-video object-cover" />
      )}

      {/* Content */}
      <div className="p-4 space-y-3">
        <p className="text-sm text-zinc-300 leading-relaxed">{post.content}</p>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 text-xs text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-full border border-brand-500/20">
                <Tag size={9} />{tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4 pt-1 border-t border-zinc-800">
          <button onClick={toggle} className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? 'text-red-400' : 'text-zinc-500 hover:text-red-400'}`}>
            <Heart size={16} className={liked ? 'fill-red-400' : ''} />
            {likes}
          </button>
          <button onClick={() => setShowComments(s => !s)} className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-blue-400 transition-colors">
            <MessageCircle size={16} />
            {post.comments.length}
          </button>
        </div>

        {/* Comments */}
        {showComments && post.comments.length > 0 && (
          <div className="space-y-2 pt-2">
            {post.comments.map(c => (
              <div key={c.id} className="flex gap-2">
                <img src={c.authorAvatar} alt="" className="w-7 h-7 rounded-full object-cover shrink-0" />
                <div className="bg-zinc-800 rounded-lg px-3 py-2 flex-1">
                  <p className="text-xs font-semibold text-zinc-300">{c.authorName}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{c.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function PersonalFeed() {
  return (
    <div className="p-6 max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Feed dos Alunos</h1>
        <p className="text-zinc-400 text-sm mt-1">Compartilhamentos e conquistas da comunidade MB Fitness</p>
      </div>
      {FEED_POSTS.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  )
}
