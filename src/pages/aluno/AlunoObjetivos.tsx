import { Target, CheckCircle, Clock, PauseCircle, Trophy } from 'lucide-react'
import { LOGGED_IN_ALUNO } from '../../data/mockData'

export default function AlunoObjetivos() {
  const aluno = LOGGED_IN_ALUNO
  const objective = aluno.objective

  const statusBadge = objective.status === 'in_progress'
    ? 'bg-brand-500/10 text-brand-400 border-brand-500/20'
    : objective.status === 'paused'
      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
      : 'bg-blue-500/10 text-blue-400 border-blue-500/20'

  const statusIcon = objective.status === 'in_progress'
    ? <Clock size={12} />
    : objective.status === 'paused'
      ? <PauseCircle size={12} />
      : <CheckCircle size={12} />

  const objectiveProgress = Math.round(
    objective.goals.reduce((acc, goal) => {
      const total = Math.abs(goal.targetValue - goal.startValue)
      const done = Math.abs(goal.currentValue - goal.startValue)
      return acc + Math.min(100, (done / total) * 100)
    }, 0) / objective.goals.length
  )

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Objetivos</h1>
        <p className="text-zinc-400 text-sm mt-1">Metas do ciclo atual e progresso</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Objetivo Atual</p>
            <h2 className="text-xl font-black text-white">{objective.title}</h2>
            <p className="text-sm text-zinc-400 mt-1 max-w-xl">{objective.description}</p>
          </div>
          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full border ${statusBadge}`}>
            {statusIcon}
            {objective.status === 'in_progress' ? 'Em andamento' : objective.status === 'paused' ? 'Pausado' : 'Concluído'}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
          <span>{new Date(objective.startDate).toLocaleDateString('pt-BR')}</span>
          <span>{new Date(objective.endDate).toLocaleDateString('pt-BR')}</span>
        </div>
        <div className="h-2.5 bg-zinc-800 rounded-full mb-2">
          <div className="h-2.5 bg-gradient-to-r from-brand-600 to-brand-400 rounded-full" style={{ width: `${objectiveProgress}%` }} />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-400">Progresso geral</span>
          <span className="text-lg font-black text-white">{objectiveProgress}%</span>
        </div>
      </div>

      <div className="space-y-3">
        {objective.goals.map(goal => {
          const total = Math.abs(goal.targetValue - goal.startValue)
          const done = Math.abs(goal.currentValue - goal.startValue)
          const pct = Math.min(100, Math.round((done / total) * 100))
          const completed = pct >= 100

          return (
            <div key={goal.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${completed ? 'bg-brand-500/15 border-brand-500/30' : 'bg-zinc-800 border-zinc-700'}`}>
                  {completed ? <Trophy size={16} className="text-brand-400" /> : <Target size={16} className="text-zinc-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">{goal.title}</h3>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${completed ? 'bg-brand-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                      {completed ? 'Concluído' : `${pct}%`}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">{goal.description}</p>

                  <div className="flex items-center justify-between mt-3 mb-1 text-xs">
                    <span className="text-zinc-500">Início: {goal.startValue}{goal.unit}</span>
                    <span className="text-white font-semibold">Atual: {goal.currentValue}{goal.unit}</span>
                    <span className="text-zinc-500">Meta: {goal.targetValue}{goal.unit}</span>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full">
                    <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, background: completed ? '#22c55e' : '#3b82f6' }} />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
