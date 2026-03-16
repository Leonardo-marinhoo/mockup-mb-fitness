import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart,
  PolarGrid, PolarAngleAxis, Radar,
} from 'recharts'
import { Ruler, Scale, Percent, Activity } from 'lucide-react'
import { LOGGED_IN_ALUNO } from '../../data/mockData'

export default function AlunoMedicoes() {
  const aluno = LOGGED_IN_ALUNO
  const data = aluno.measurements.map(m => ({
    ...m,
    month: new Date(m.date).toLocaleDateString('pt-BR', { month: 'short' }),
  }))
  const latest = data[data.length - 1]
  const first = data[0]

  const radarData = [
    { metric: 'Peito', value: latest.chest, full: 120 },
    { metric: 'Cintura', value: latest.waist, full: 120 },
    { metric: 'Quadril', value: latest.hip, full: 120 },
    { metric: 'Braço', value: latest.arm * 2.5, full: 120 },
    { metric: 'Coxa', value: latest.thigh * 1.6, full: 120 },
  ]

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Medições Antropométricas</h1>
        <p className="text-zinc-400 text-sm mt-1">Acompanhe suas medidas corporais</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><Scale size={15} className="text-brand-400" /><span className="text-xs text-zinc-500">Peso</span></div>
          <p className="text-2xl font-black text-white">{latest.weight}kg</p>
          <p className="text-xs text-brand-400 mt-1">-{(first.weight - latest.weight).toFixed(1)}kg</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><Percent size={15} className="text-orange-400" /><span className="text-xs text-zinc-500">BF</span></div>
          <p className="text-2xl font-black text-white">{latest.bodyFat}%</p>
          <p className="text-xs text-brand-400 mt-1">-{(first.bodyFat - latest.bodyFat).toFixed(1)}%</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><Activity size={15} className="text-blue-400" /><span className="text-xs text-zinc-500">Massa Magra</span></div>
          <p className="text-2xl font-black text-white">{latest.muscleMass}kg</p>
          <p className="text-xs text-brand-400 mt-1">+{(latest.muscleMass - first.muscleMass).toFixed(1)}kg</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2"><Ruler size={15} className="text-amber-400" /><span className="text-xs text-zinc-500">Cintura</span></div>
          <p className="text-2xl font-black text-white">{latest.waist}cm</p>
          <p className="text-xs text-brand-400 mt-1">-{(first.waist - latest.waist).toFixed(1)}cm</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="font-semibold text-white mb-4">Evolução de Medidas</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="month" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#27272a', border: '1px solid #3f3f46', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#f4f4f5' }}
                />
                <Line type="monotone" dataKey="waist" name="Cintura" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="chest" name="Peito" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="hip" name="Quadril" stroke="#eab308" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="font-semibold text-white mb-4">Distribuição Corporal Atual</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#3f3f46" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                <Radar dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-800">
          <h3 className="font-semibold text-white">Histórico de Medições</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="px-4 py-3 text-left text-xs text-zinc-500 uppercase">Data</th>
              <th className="px-4 py-3 text-left text-xs text-zinc-500 uppercase">Peso</th>
              <th className="px-4 py-3 text-left text-xs text-zinc-500 uppercase">BF</th>
              <th className="px-4 py-3 text-left text-xs text-zinc-500 uppercase hidden sm:table-cell">M. Muscular</th>
              <th className="px-4 py-3 text-left text-xs text-zinc-500 uppercase hidden md:table-cell">Cintura</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {aluno.measurements.slice().reverse().map(m => (
              <tr key={m.date} className="hover:bg-zinc-800/30 transition-colors">
                <td className="px-4 py-3 text-sm text-zinc-300">{new Date(m.date).toLocaleDateString('pt-BR')}</td>
                <td className="px-4 py-3 text-sm text-white font-semibold">{m.weight}kg</td>
                <td className="px-4 py-3 text-sm text-orange-400">{m.bodyFat}%</td>
                <td className="px-4 py-3 text-sm text-blue-400 hidden sm:table-cell">{m.muscleMass}kg</td>
                <td className="px-4 py-3 text-sm text-zinc-400 hidden md:table-cell">{m.waist}cm</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
