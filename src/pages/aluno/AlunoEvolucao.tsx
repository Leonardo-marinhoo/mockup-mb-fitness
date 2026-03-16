import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from 'recharts'
import { Trophy, TrendingUp, Zap, Target } from 'lucide-react'
import { LOGGED_IN_ALUNO } from '../../data/mockData'

export default function AlunoEvolucao() {
  const aluno = LOGGED_IN_ALUNO
  const chartData = aluno.measurements.map(m => ({
    ...m,
    month: new Date(m.date).toLocaleDateString('pt-BR', { month: 'short' }),
  }))

  const first = chartData[0]
  const latest = chartData[chartData.length - 1]

  const bodyScore = Math.round(
    ((first.bodyFat - latest.bodyFat) * 3 +
      (latest.muscleMass - first.muscleMass) * 4 +
      (first.weight - latest.weight) * 2) * 4
  )

  const consistency = 87

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Evolução</h1>
        <p className="text-zinc-400 text-sm mt-1">Sua jornada de performance nos últimos meses</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><Trophy size={15} className="text-amber-400" /><span className="text-xs text-zinc-500">Body Score</span></div>
          <p className="text-2xl font-black text-white">{bodyScore}</p>
          <p className="text-xs text-brand-400 mt-1">+42 pts no ciclo</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><TrendingUp size={15} className="text-brand-400" /><span className="text-xs text-zinc-500">Consistência</span></div>
          <p className="text-2xl font-black text-white">{consistency}%</p>
          <p className="text-xs text-zinc-500 mt-1">presença em treinos</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><Zap size={15} className="text-blue-400" /><span className="text-xs text-zinc-500">Massa Magra</span></div>
          <p className="text-2xl font-black text-white">+{(latest.muscleMass - first.muscleMass).toFixed(1)}kg</p>
          <p className="text-xs text-brand-400 mt-1">crescimento real</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><Target size={15} className="text-orange-400" /><span className="text-xs text-zinc-500">Objetivos</span></div>
          <p className="text-2xl font-black text-white">3/4</p>
          <p className="text-xs text-zinc-500 mt-1">metas {'>'} 70%</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="font-semibold text-white mb-4">Body Fat % (queda)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="bfGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="month" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#27272a', border: '1px solid #3f3f46', borderRadius: 8 }} />
                <Area type="monotone" dataKey="bodyFat" stroke="#22c55e" strokeWidth={2.5} fill="url(#bfGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="font-semibold text-white mb-4">Massa Muscular % (subida)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="month" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#27272a', border: '1px solid #3f3f46', borderRadius: 8 }} />
                <Line type="monotone" dataKey="muscleMass" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h3 className="font-semibold text-white mb-4">Resumo de Transformação</h3>
        <div className="grid sm:grid-cols-3 gap-4 text-center">
          <div className="bg-zinc-800/60 rounded-xl p-4">
            <p className="text-xs text-zinc-500 mb-1">Peso</p>
            <p className="text-xl font-black text-white">{first.weight}kg → {latest.weight}kg</p>
            <p className="text-sm text-brand-400 mt-1">-{(first.weight - latest.weight).toFixed(1)}kg</p>
          </div>
          <div className="bg-zinc-800/60 rounded-xl p-4">
            <p className="text-xs text-zinc-500 mb-1">Gordura Corporal</p>
            <p className="text-xl font-black text-white">{first.bodyFat}% → {latest.bodyFat}%</p>
            <p className="text-sm text-brand-400 mt-1">-{(first.bodyFat - latest.bodyFat).toFixed(1)} pontos</p>
          </div>
          <div className="bg-zinc-800/60 rounded-xl p-4">
            <p className="text-xs text-zinc-500 mb-1">Massa Muscular</p>
            <p className="text-xl font-black text-white">{first.muscleMass}kg → {latest.muscleMass}kg</p>
            <p className="text-sm text-blue-400 mt-1">+{(latest.muscleMass - first.muscleMass).toFixed(1)}kg</p>
          </div>
        </div>
      </div>
    </div>
  )
}
