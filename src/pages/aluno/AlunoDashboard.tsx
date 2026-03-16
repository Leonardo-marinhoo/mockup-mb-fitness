import { Flame, Target, TrendingDown, Award, Calendar, Dumbbell } from 'lucide-react'
import { LOGGED_IN_ALUNO, TODAY_SCHEDULE } from '../../data/mockData'

export default function AlunoDashboard() {
  const aluno = LOGGED_IN_ALUNO
  const lastMeasure = aluno.measurements[aluno.measurements.length - 1]
  const firstMeasure = aluno.measurements[0]
  const weightLost = firstMeasure.weight - lastMeasure.weight
  const bfDrop = firstMeasure.bodyFat - lastMeasure.bodyFat

  const todaySession = TODAY_SCHEDULE.find(s => s.alunoId === aluno.id)

  // Today is Sunday (15/03/2026), so today's workout (Treino C was Quarta/Sábado)
  const todaysWorkout = aluno.workouts[1] // Treino B on paper, just display next

  const dayOfWeek = new Date('2026-03-15').toLocaleDateString('pt-BR', { weekday: 'long' })

  return (
    <div className="p-6 space-y-8 max-w-4xl">
      {/* Greeting */}
      <div className="bg-gradient-to-r from-brand-900/30 to-zinc-900 border border-brand-500/20 rounded-2xl p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-brand-400 text-sm font-medium capitalize">{dayOfWeek}, 15 de março de 2026</p>
            <h1 className="text-2xl font-bold text-white mt-1">Bom dia, {aluno.name.split(' ')[0]}! 🔥</h1>
            <p className="text-zinc-400 text-sm mt-1">Continue assim — você está a <span className="text-brand-400 font-semibold">3kg</span> do seu objetivo de peso.</p>
          </div>
          <img src={aluno.avatar} alt="" className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-500/30" />
        </div>
      </div>

      {/* Progress stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown size={16} className="text-brand-400" />
            <span className="text-xs text-zinc-500">Peso perdido</span>
          </div>
          <p className="text-2xl font-black text-white">-{weightLost.toFixed(1)}<span className="text-sm font-normal text-zinc-400">kg</span></p>
          <p className="text-xs text-zinc-500 mt-1">desde out/25</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Flame size={16} className="text-orange-400" />
            <span className="text-xs text-zinc-500">Gordura reduzida</span>
          </div>
          <p className="text-2xl font-black text-white">-{bfDrop.toFixed(1)}<span className="text-sm font-normal text-zinc-400">%</span></p>
          <p className="text-xs text-zinc-500 mt-1">de BF</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target size={16} className="text-blue-400" />
            <span className="text-xs text-zinc-500">Peso atual</span>
          </div>
          <p className="text-2xl font-black text-white">{lastMeasure.weight}<span className="text-sm font-normal text-zinc-400">kg</span></p>
          <p className="text-xs text-zinc-500 mt-1">meta: 78kg</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Award size={16} className="text-amber-400" />
            <span className="text-xs text-zinc-500">BF% atual</span>
          </div>
          <p className="text-2xl font-black text-white">{lastMeasure.bodyFat}<span className="text-sm font-normal text-zinc-400">%</span></p>
          <p className="text-xs text-zinc-500 mt-1">meta: 15%</p>
        </div>
      </div>

      {/* Today session */}
      {todaySession && (
        <div className="bg-zinc-900 border border-brand-500/30 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={16} className="text-brand-400" />
            <h3 className="font-semibold text-white">Sessão de Hoje</h3>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-3xl font-black text-brand-400">{todaySession.time}</p>
              <p className="text-xs text-zinc-500">{todaySession.duration}min</p>
            </div>
            <div className="w-px h-10 bg-zinc-700" />
            <div>
              <p className="text-sm font-semibold text-white">{todaySession.location}</p>
              <p className="text-xs text-zinc-400 mt-0.5">{todaySession.address}</p>
            </div>
            <div className="ml-auto">
              <span className="px-3 py-1.5 bg-brand-500 text-white text-xs font-bold rounded-full">✓ Confirmado</span>
            </div>
          </div>
        </div>
      )}

      {/* Current workout preview */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Dumbbell size={16} className="text-brand-400" />
            <h3 className="font-semibold text-white">Próximo Treino — {todaysWorkout?.label}</h3>
          </div>
          <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-1 rounded-lg">{todaysWorkout?.type}</span>
        </div>
        <div className="space-y-2">
          {todaysWorkout?.exercises.slice(0, 5).map((ex, i) => (
            <div key={ex.id} className="flex items-center gap-3 py-2 border-b border-zinc-800 last:border-0">
              <span className="text-xs font-bold text-zinc-600 w-4">{i + 1}</span>
              <span className="text-sm text-zinc-300 flex-1">{ex.name}</span>
              <span className="text-xs text-zinc-500">{ex.sets}×{ex.reps}</span>
              <span className="text-xs text-zinc-500 w-14 text-right">{ex.weight}</span>
            </div>
          ))}
          {(todaysWorkout?.exercises.length ?? 0) > 5 && (
            <p className="text-xs text-zinc-500 pt-1">+{(todaysWorkout?.exercises.length ?? 0) - 5} exercícios</p>
          )}
        </div>
      </div>

      {/* Objective progress */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Target size={16} className="text-brand-400" />
          <h3 className="font-semibold text-white">Objetivo: {aluno.objective.title}</h3>
        </div>
        <div className="space-y-3">
          {aluno.objective.goals.map(goal => {
            const total = Math.abs(goal.targetValue - goal.startValue)
            const done = Math.abs(goal.currentValue - goal.startValue)
            const pct = Math.min(100, Math.round((done / total) * 100))
            return (
              <div key={goal.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-zinc-300">{goal.title}</span>
                  <span className="text-sm font-bold text-white">{pct}%</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{ width: `${pct}%`, background: pct >= 80 ? '#22c55e' : pct >= 50 ? '#eab308' : '#3b82f6' }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
