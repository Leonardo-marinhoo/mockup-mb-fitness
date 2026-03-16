import { PlayCircle, FileText, Headphones, CheckCircle2, Calendar, Clock } from 'lucide-react'
import { MENTORSHIP_CONTENT, SCHEDULED_MENTORSHIPS } from '../../data/mockData'

export default function AlunoMentorias() {
  const watched = MENTORSHIP_CONTENT.filter(c => c.watched).length

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Mentorias</h1>
        <p className="text-zinc-400 text-sm mt-1">Conteúdos exclusivos MB Fitness para acelerar sua evolução</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h3 className="font-semibold text-white">Progresso de Estudos</h3>
          <span className="text-xs text-zinc-500">{watched}/{MENTORSHIP_CONTENT.length} conteúdos finalizados</span>
        </div>
        <div className="h-2 bg-zinc-800 rounded-full">
          <div className="h-2 bg-gradient-to-r from-brand-600 to-brand-400 rounded-full" style={{ width: `${(watched / MENTORSHIP_CONTENT.length) * 100}%` }} />
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-zinc-400 mb-3">Próximas sessões com o Personal</h3>
        <div className="space-y-2">
          {SCHEDULED_MENTORSHIPS.map(item => (
            <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0">
                <Calendar size={16} className="text-brand-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{new Date(item.date).toLocaleDateString('pt-BR')} · {item.time} · {item.duration}min · {item.type}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${item.status === 'confirmed' ? 'bg-brand-500/10 text-brand-400' : 'bg-blue-500/10 text-blue-400'}`}>
                {item.status === 'confirmed' ? 'Confirmada' : 'Agendada'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-zinc-400 mb-3">Biblioteca de Conteúdo</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MENTORSHIP_CONTENT.map(content => {
            const icon = content.type === 'video' ? <PlayCircle size={15} className="text-brand-400" />
              : content.type === 'pdf' ? <FileText size={15} className="text-blue-400" />
                : <Headphones size={15} className="text-amber-400" />

            return (
              <div key={content.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden group hover:border-brand-500/40 transition-colors">
                <div className="relative">
                  <img src={content.thumbnail} alt="" className="w-full aspect-video object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="w-12 h-12 rounded-full bg-brand-500 text-white flex items-center justify-center">
                      <PlayCircle size={22} className="fill-white" />
                    </button>
                  </div>
                  {content.watched && (
                    <span className="absolute top-2 right-2 bg-brand-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 size={10} /> Assistido
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {icon}
                    <span className="text-[11px] uppercase tracking-wider text-zinc-500">{content.category}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white leading-snug min-h-[2.4rem]">{content.title}</h4>
                  <p className="text-xs text-zinc-500 mt-2 flex items-center gap-1"><Clock size={11} />{content.duration}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
