import { useState } from 'react'
import { Search, Plus, Phone, Mail, Target, Calendar } from 'lucide-react'
import { ALL_ALUNOS } from '../../data/mockData'

export default function PersonalAlunos() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all')
  const [selected, setSelected] = useState(ALL_ALUNOS[0])

  const filtered = ALL_ALUNOS.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || a.status === filterStatus
    return matchSearch && matchStatus
  })

  const lastMeasure = selected.measurements[selected.measurements.length - 1]

  return (
    <div className="flex h-full">
      {/* Left panel: list */}
      <div className="w-80 shrink-0 border-r border-zinc-800 flex flex-col bg-zinc-900/30">
        <div className="p-4 border-b border-zinc-800 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Alunos</h2>
            <button className="p-1.5 bg-brand-500 rounded-lg hover:bg-brand-600 transition-colors">
              <Plus size={16} className="text-white" />
            </button>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar aluno..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'active', 'inactive'] as const).map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`flex-1 text-xs py-1.5 rounded-lg font-medium transition-colors ${filterStatus === s ? 'bg-brand-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
              >
                {s === 'all' ? 'Todos' : s === 'active' ? 'Ativos' : 'Inativos'}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {filtered.map(aluno => (
            <button
              key={aluno.id}
              onClick={() => setSelected(aluno)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${selected.id === aluno.id ? 'bg-zinc-800 border-r-2 border-brand-500' : 'hover:bg-zinc-800/50'}`}
            >
              <div className="relative shrink-0">
                <img src={aluno.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-zinc-900 ${aluno.status === 'active' ? 'bg-brand-500' : 'bg-zinc-500'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{aluno.name}</p>
                <p className="text-xs text-zinc-500 truncate">{aluno.objective.title}</p>
              </div>
              <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium uppercase
                ${aluno.plan === 'vip' ? 'text-amber-400 bg-amber-500/10' : aluno.plan === 'premium' ? 'text-brand-400 bg-brand-500/10' : 'text-zinc-400 bg-zinc-700/50'}`}>
                {aluno.plan}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right panel: detail */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start gap-5">
          <img src={selected.avatar} alt="" className="w-20 h-20 rounded-2xl object-cover ring-2 ring-brand-500/30" />
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-white">{selected.name}</h1>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold uppercase
                ${selected.status === 'active' ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                {selected.status === 'active' ? 'Ativo' : 'Inativo'}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold uppercase
                ${selected.plan === 'vip' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : selected.plan === 'premium' ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                  : 'bg-zinc-700/50 text-zinc-300 border border-zinc-700'}`}>
                Plano {selected.plan}
              </span>
            </div>
            <div className="flex flex-wrap gap-4 mt-2">
              <span className="flex items-center gap-1.5 text-sm text-zinc-400"><Mail size={14} />{selected.email}</span>
              <span className="flex items-center gap-1.5 text-sm text-zinc-400"><Phone size={14} />{selected.phone}</span>
              <span className="flex items-center gap-1.5 text-sm text-zinc-400"><Calendar size={14} />Desde {new Date(selected.startDate).toLocaleDateString('pt-BR')}</span>
            </div>
          </div>
        </div>

        {/* Objective section */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Target size={18} className="text-brand-400" />
            <h3 className="font-semibold text-white">Objetivo Atual</h3>
            <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-medium
              ${selected.objective.status === 'in_progress' ? 'bg-brand-500/10 text-brand-400' : selected.objective.status === 'paused' ? 'bg-amber-500/10 text-amber-400' : 'bg-zinc-700/50 text-zinc-400'}`}>
              {selected.objective.status === 'in_progress' ? 'Em andamento' : selected.objective.status === 'paused' ? 'Pausado' : 'Concluído'}
            </span>
          </div>
          <p className="text-base font-bold text-white mb-1">{selected.objective.title}</p>
          <p className="text-sm text-zinc-400 mb-4">{selected.objective.description}</p>
          <div className="space-y-3">
            {selected.objective.goals.map(goal => {
              const total = Math.abs(goal.targetValue - goal.startValue)
              const done = Math.abs(goal.currentValue - goal.startValue)
              const pct = Math.min(100, Math.round((done / total) * 100))
              return (
                <div key={goal.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-zinc-300">{goal.title}</span>
                    <span className="text-sm text-white font-semibold">{goal.currentValue}{goal.unit} <span className="text-zinc-500 font-normal">/ {goal.targetValue}{goal.unit}</span></span>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full">
                    <div className="h-2 bg-gradient-to-r from-brand-600 to-brand-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs text-zinc-500 mt-0.5">{pct}% concluído</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Latest measurements */}
        {lastMeasure && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h3 className="font-semibold text-white mb-4">Última Medição — {new Date(lastMeasure.date).toLocaleDateString('pt-BR')}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Peso', value: `${lastMeasure.weight} kg` },
                { label: 'Gordura', value: `${lastMeasure.bodyFat}%` },
                { label: 'Massa Muscular', value: `${lastMeasure.muscleMass} kg` },
                { label: 'Cintura', value: `${lastMeasure.waist} cm` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-zinc-800/50 rounded-lg p-3">
                  <p className="text-xs text-zinc-500 mb-1">{label}</p>
                  <p className="text-base font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active workout sheet count */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="font-semibold text-white mb-3">Fichas de Treino Ativas</h3>
          {selected.workouts.filter(w => w.active).length === 0 ? (
            <p className="text-sm text-zinc-500">Nenhuma ficha ativa no momento.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {selected.workouts.filter(w => w.active).map(w => (
                <div key={w.id} className="px-3 py-2 bg-zinc-800 rounded-lg border border-zinc-700">
                  <p className="text-sm font-semibold text-white">{w.label}</p>
                  <p className="text-xs text-zinc-400">{w.type} · {w.days.join(', ')}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
