import { useState } from 'react'
import { Clock, Weight, ChevronDown, CheckCircle } from 'lucide-react'
import { LOGGED_IN_ALUNO } from '../../data/mockData'

const categoryColors: Record<string, string> = {
  chest: 'bg-blue-500/10 text-blue-400',
  back: 'bg-purple-500/10 text-purple-400',
  legs: 'bg-amber-500/10 text-amber-400',
  shoulders: 'bg-orange-500/10 text-orange-400',
  arms: 'bg-pink-500/10 text-pink-400',
  core: 'bg-brand-500/10 text-brand-400',
  cardio: 'bg-red-500/10 text-red-400',
}

const categoryLabels: Record<string, string> = {
  chest: 'Peito', back: 'Costas', legs: 'Pernas',
  shoulders: 'Ombro', arms: 'Braços', core: 'Core', cardio: 'Cardio',
}

export default function AlunoTreino() {
  const aluno = LOGGED_IN_ALUNO
  const workouts = aluno.workouts
  const [activeTab, setActiveTab] = useState(0)
  const [done, setDone] = useState<Set<string>>(new Set())
  const [expanded, setExpanded] = useState<string | null>(null)

  const workout = workouts[activeTab]
  const completedCount = workout?.exercises.filter(e => done.has(e.id)).length ?? 0

  const toggleDone = (id: string) => {
    setDone(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  if (!workout) return <div className="p-6 text-zinc-400">Nenhuma ficha ativa.</div>

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Meu Treino</h1>
        <p className="text-zinc-400 text-sm mt-1">Fichas ativas do ciclo atual</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {workouts.map((w, i) => (
          <button
            key={w.id}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors border
              ${activeTab === i ? 'bg-brand-500 border-brand-500 text-white' : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:text-white'}`}
          >
            {w.label} <span className="opacity-60 font-normal text-xs">· {w.type}</span>
          </button>
        ))}
      </div>

      {/* Workout header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">{workout.label} — {workout.type}</h2>
            <p className="text-sm text-zinc-400 mt-1">{workout.days.join(' · ')} · {workout.exercises.length} exercícios</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-brand-400">{completedCount}/{workout.exercises.length}</p>
            <p className="text-xs text-zinc-500">exercícios concluídos</p>
          </div>
        </div>
        <div className="h-2 bg-zinc-800 rounded-full mt-4">
          <div
            className="h-2 bg-gradient-to-r from-brand-600 to-brand-400 rounded-full transition-all"
            style={{ width: `${(completedCount / workout.exercises.length) * 100}%` }}
          />
        </div>
        {completedCount === workout.exercises.length && workout.exercises.length > 0 && (
          <div className="mt-3 flex items-center gap-2 text-brand-400">
            <CheckCircle size={16} />
            <span className="text-sm font-semibold">Treino completo! Excelente trabalho! 🔥</span>
          </div>
        )}
      </div>

      {/* Exercises */}
      <div className="space-y-2">
        {workout.exercises.map((ex, idx) => {
          const isDone = done.has(ex.id)
          const isOpen = expanded === ex.id
          return (
            <div key={ex.id} className={`bg-zinc-900 border rounded-xl overflow-hidden transition-colors ${isDone ? 'border-brand-500/30 bg-brand-500/5' : 'border-zinc-800'}`}>
              <div className="flex items-center gap-3 p-4">
                <button
                  onClick={() => toggleDone(ex.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${isDone ? 'bg-brand-500 border-brand-500' : 'border-zinc-600 hover:border-brand-500'}`}
                >
                  {isDone && <CheckCircle size={14} className="text-white" />}
                </button>
                <span className="text-xs font-bold text-zinc-600 w-4 shrink-0">{idx + 1}</span>
                <button
                  className="flex-1 text-left"
                  onClick={() => setExpanded(isOpen ? null : ex.id)}
                >
                  <p className={`text-sm font-semibold transition-colors ${isDone ? 'text-zinc-500 line-through' : 'text-white'}`}>{ex.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${categoryColors[ex.category]}`}>
                      {categoryLabels[ex.category]}
                    </span>
                    <span className="text-xs text-zinc-500">{ex.sets}×{ex.reps} · {ex.weight}</span>
                    <span className="flex items-center gap-0.5 text-xs text-zinc-500"><Clock size={10} />{ex.rest}</span>
                  </div>
                </button>
                <button onClick={() => setExpanded(isOpen ? null : ex.id)}>
                  <ChevronDown size={16} className={`text-zinc-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
              {isOpen && (
                <div className="px-4 pb-4 pt-0 border-t border-zinc-800">
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    <div className="bg-zinc-800 rounded-lg p-2.5 text-center">
                      <p className="text-xs text-zinc-500">Séries</p>
                      <p className="text-base font-bold text-white mt-0.5">{ex.sets}</p>
                    </div>
                    <div className="bg-zinc-800 rounded-lg p-2.5 text-center">
                      <p className="text-xs text-zinc-500">Reps</p>
                      <p className="text-base font-bold text-white mt-0.5">{ex.reps}</p>
                    </div>
                    <div className="bg-zinc-800 rounded-lg p-2.5 text-center">
                      <p className="text-xs text-zinc-500 flex items-center justify-center gap-0.5"><Weight size={10} />Carga</p>
                      <p className="text-base font-bold text-brand-400 mt-0.5">{ex.weight}</p>
                    </div>
                    <div className="bg-zinc-800 rounded-lg p-2.5 text-center">
                      <p className="text-xs text-zinc-500 flex items-center justify-center gap-0.5"><Clock size={10} />Descanso</p>
                      <p className="text-base font-bold text-white mt-0.5">{ex.rest}</p>
                    </div>
                  </div>
                  {ex.notes && (
                    <div className="mt-2 px-3 py-2 bg-brand-500/5 border border-brand-500/20 rounded-lg">
                      <p className="text-xs text-brand-400">💡 {ex.notes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
