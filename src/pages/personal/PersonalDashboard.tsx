import type { ElementType } from 'react'
import { Users, Calendar, DollarSign, TrendingUp, Clock, MapPin, Wifi, CheckCircle } from 'lucide-react'
import { TODAY_SCHEDULE, ALL_ALUNOS, FINANCIAL_DATA, PERSONAL_INFO } from '../../data/mockData'

function StatCard({ icon: Icon, label, value, sub, color = 'brand' }: { icon: ElementType; label: string; value: string; sub?: string; color?: string }) {
  const colors: Record<string, string> = {
    brand: 'bg-brand-500/10 border-brand-500/20 text-brand-400',
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    purple: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    amber: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
  }
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <div className={`w-10 h-10 rounded-lg border flex items-center justify-center mb-3 ${colors[color]}`}>
        <Icon size={20} />
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-zinc-400 mt-0.5">{label}</p>
      {sub && <p className="text-xs text-zinc-600 mt-1">{sub}</p>}
    </div>
  )
}

export default function PersonalDashboard() {
  const activeAlunos = ALL_ALUNOS.filter(a => a.status === 'active').length
  const thisMonth = FINANCIAL_DATA[FINANCIAL_DATA.length - 1]

  return (
    <div className="p-6 space-y-8 max-w-7xl">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-white">Olá, {PERSONAL_INFO.name.split(' ')[0]}! 👊</h1>
        <p className="text-zinc-400 mt-1">Você tem <span className="text-brand-400 font-semibold">{TODAY_SCHEDULE.length} sessões</span> agendadas para hoje.</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total de Alunos" value={String(ALL_ALUNOS.length)} sub={`${activeAlunos} ativos`} />
        <StatCard icon={Calendar} label="Sessões Hoje" value={String(TODAY_SCHEDULE.length)} sub="confirmadas" color="blue" />
        <StatCard icon={DollarSign} label="Receita Mar/26" value={`R$ ${thisMonth.revenue.toLocaleString('pt-BR')}`} sub={`R$ ${thisMonth.received.toLocaleString('pt-BR')} recebido`} color="brand" />
        <StatCard icon={TrendingUp} label="Inadimplência" value={`R$ ${thisMonth.pending.toLocaleString('pt-BR')}`} sub="1 aluno em atraso" color="amber" />
      </div>

      {/* Today's sessions */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Agenda de Hoje — {new Date('2026-03-15').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {TODAY_SCHEDULE.map(session => (
            <div key={session.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex gap-4">
              <img src={session.alunoAvatar} alt={session.alunoName} className="w-11 h-11 rounded-full object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{session.alunoName}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-xs text-zinc-400">
                    <Clock size={12} /> {session.time} · {session.duration}min
                  </span>
                  {session.type === 'presencial'
                    ? <span className="flex items-center gap-1 text-xs text-zinc-400"><MapPin size={12} />{session.location}</span>
                    : <span className="flex items-center gap-1 text-xs text-blue-400"><Wifi size={12} />Online</span>
                  }
                </div>
              </div>
              <span className="flex items-center gap-1 text-xs text-brand-400 shrink-0">
                <CheckCircle size={13} /> Confirmada
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent students */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Alunos — Última Atividade</h2>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Aluno</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider hidden sm:table-cell">Objetivo</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider hidden md:table-cell">Plano</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {ALL_ALUNOS.slice(0, 6).map(aluno => (
                <tr key={aluno.id} className="hover:bg-zinc-800/40 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={aluno.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-medium text-white">{aluno.name}</p>
                        <p className="text-xs text-zinc-500">{aluno.age} anos</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <p className="text-xs text-zinc-400 max-w-[200px] truncate">{aluno.objective.title}</p>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize
                      ${aluno.plan === 'vip' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : aluno.plan === 'premium' ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                        : 'bg-zinc-700/50 text-zinc-300 border border-zinc-700'}`}>
                      {aluno.plan}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full
                      ${aluno.status === 'active' ? 'bg-brand-500/10 text-brand-400' : 'bg-red-500/10 text-red-400'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${aluno.status === 'active' ? 'bg-brand-500' : 'bg-red-500'}`} />
                      {aluno.status === 'active' ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
