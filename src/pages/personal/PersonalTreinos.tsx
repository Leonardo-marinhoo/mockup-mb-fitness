import { useState } from 'react'
import { ChevronDown, Dumbbell, Clock, Weight } from 'lucide-react'
import { ALL_ALUNOS } from '../../data/mockData'
import type { WorkoutSheet } from '../../types'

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

function WorkoutTab({ workout }: { workout: WorkoutSheet }) {
  const [expanded, setExpanded] = useState<string | null>(null)
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3 mb-4">
        <div className="px-3 py-1.5 bg-zinc-800 rounded-lg border border-zinc-700">
          <p className="text-sm font-bold text-white">{workout.label}</p>
          <p className="text-xs text-zinc-400">{workout.type}</p>
        </div>
        <div className="text-xs text-zinc-500">
          {workout.days.join(' / ')} · Vigência: {new Date(workout.startDate).toLocaleDateString('pt-BR')} → {new Date(workout.endDate).toLocaleDateString('pt-BR')}
        </div>
      </div>
      {workout.exercises.map((ex, idx) => (
        <div key={ex.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === ex.id ? null : ex.id)}
            className="w-full flex items-center gap-3 p-4 text-left hover:bg-zinc-800/50 transition-colors"
          >
            <span className="text-xs font-bold text-zinc-600 w-5">{idx + 1}</span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">{ex.name}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${categoryColors[ex.category]}`}>
                  {categoryLabels[ex.category]}
                </span>
                <span className="text-xs text-zinc-500">{ex.sets} séries × {ex.reps}</span>
                <span className="text-xs text-zinc-500">{ex.weight}</span>
              </div>
            </div>
            <ChevronDown size={16} className={`text-zinc-500 transition-transform ${expanded === ex.id ? 'rotate-180' : ''}`} />
          </button>
          {expanded === ex.id && (
            <div className="px-4 pb-4 border-t border-zinc-800 pt-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-zinc-800/60 rounded-lg p-3">
                  <p className="text-xs text-zinc-500 mb-1 flex items-center gap-1"><Dumbbell size={11} />Séries</p>
                  <p className="text-base font-bold text-white">{ex.sets}</p>
                </div>
                <div className="bg-zinc-800/60 rounded-lg p-3">
                  <p className="text-xs text-zinc-500 mb-1">Repetições</p>
                  <p className="text-base font-bold text-white">{ex.reps}</p>
                </div>
                <div className="bg-zinc-800/60 rounded-lg p-3">
                  <p className="text-xs text-zinc-500 mb-1 flex items-center gap-1"><Weight size={11} />Carga</p>
                  <p className="text-base font-bold text-white">{ex.weight}</p>
                </div>
                <div className="bg-zinc-800/60 rounded-lg p-3">
                  <p className="text-xs text-zinc-500 mb-1 flex items-center gap-1"><Clock size={11} />Descanso</p>
                  <p className="text-base font-bold text-white">{ex.rest}</p>
                </div>
              </div>
              {ex.notes && (
                <div className="mt-3 px-3 py-2 bg-brand-500/5 border border-brand-500/20 rounded-lg">
                  <p className="text-xs text-brand-400">💡 {ex.notes}</p>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function PersonalTreinos() {
  const alunosComTreino = ALL_ALUNOS.filter(a => a.workouts.length > 0)
  const [selectedAlunoId, setSelectedAlunoId] = useState(alunosComTreino[0]?.id ?? '')
  const [activeTab, setActiveTab] = useState(0)

  const aluno = ALL_ALUNOS.find(a => a.id === selectedAlunoId) ?? alunosComTreino[0]
  const workouts = aluno?.workouts ?? []

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Fichas & Treinos</h1>
          <p className="text-zinc-400 text-sm mt-1">Gerencie os protocolos de treino dos alunos</p>
        </div>
      </div>

      {/* Student selector */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Selecionar Aluno</p>
        <div className="flex flex-wrap gap-2">
          {alunosComTreino.map(a => (
            <button
              key={a.id}
              onClick={() => { setSelectedAlunoId(a.id); setActiveTab(0) }}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors border
                ${selectedAlunoId === a.id ? 'bg-brand-500/15 border-brand-500/30 text-brand-400' : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white'}`}
            >
              <img src={a.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
              {a.name.split(' ')[0]}
            </button>
          ))}
          {ALL_ALUNOS.filter(a => a.workouts.length === 0).map(a => (
            <button
              key={a.id}
              onClick={() => { setSelectedAlunoId(a.id); setActiveTab(0) }}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors border
                ${selectedAlunoId === a.id ? 'bg-brand-500/15 border-brand-500/30 text-brand-400' : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:text-zinc-300'}`}
            >
              <img src={a.avatar} alt="" className="w-6 h-6 rounded-full object-cover opacity-60" />
              {a.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Workout tabs */}
      {workouts.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
          <Dumbbell size={40} className="text-zinc-700 mx-auto mb-3" />
          <p className="text-zinc-400 font-medium">Nenhuma ficha cadastrada para este aluno</p>
          <button className="mt-4 px-4 py-2 bg-brand-500 text-white text-sm font-semibold rounded-lg hover:bg-brand-600 transition-colors">
            + Criar Ficha
          </button>
        </div>
      ) : (
        <>
          <div className="flex gap-2 border-b border-zinc-800 pb-0">
            {workouts.map((w, idx) => (
              <button
                key={w.id}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2.5 text-sm font-semibold rounded-t-lg border border-b-0 transition-colors
                  ${activeTab === idx ? 'bg-zinc-900 border-zinc-700 text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
              >
                {w.label}
                <span className="ml-2 text-xs opacity-60">({w.type})</span>
              </button>
            ))}
          </div>
          <WorkoutTab workout={workouts[activeTab]} />
        </>
      )}
    </div>
  )
}
