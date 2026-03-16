import { DollarSign, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { FINANCIAL_DATA, STUDENT_PAYMENT_STATUS } from '../../data/mockData'

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-xs">
        <p className="font-semibold text-white mb-2">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: R$ {p.value.toLocaleString('pt-BR')}</p>
        ))}
      </div>
    )
  }
  return null
}

export default function PersonalFinanceiro() {
  const current = FINANCIAL_DATA[FINANCIAL_DATA.length - 1]
  const prev = FINANCIAL_DATA[FINANCIAL_DATA.length - 2]
  const growth = (((current.revenue - prev.revenue) / prev.revenue) * 100).toFixed(1)

  const paid = STUDENT_PAYMENT_STATUS.filter(s => s.status === 'paid').reduce((a, s) => a + s.value, 0)
  const overdue = STUDENT_PAYMENT_STATUS.filter(s => s.status === 'overdue').reduce((a, s) => a + s.value, 0)

  return (
    <div className="p-6 space-y-8 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Financeiro</h1>
        <p className="text-zinc-400 text-sm mt-1">Controle de receitas e pagamentos</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="w-9 h-9 bg-brand-500/10 border border-brand-500/20 rounded-lg flex items-center justify-center mb-3">
            <DollarSign size={18} className="text-brand-400" />
          </div>
          <p className="text-2xl font-bold text-white">R$ {current.revenue.toLocaleString('pt-BR')}</p>
          <p className="text-sm text-zinc-400 mt-0.5">Receita Bruta Mar/26</p>
          <p className="text-xs text-brand-400 mt-1 flex items-center gap-1"><TrendingUp size={11} />+{growth}% vs fev</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="w-9 h-9 bg-brand-500/10 border border-brand-500/20 rounded-lg flex items-center justify-center mb-3">
            <CheckCircle size={18} className="text-brand-400" />
          </div>
          <p className="text-2xl font-bold text-white">R$ {paid.toLocaleString('pt-BR')}</p>
          <p className="text-sm text-zinc-400 mt-0.5">Recebido</p>
          <p className="text-xs text-zinc-500 mt-1">{STUDENT_PAYMENT_STATUS.filter(s => s.status === 'paid').length} alunos</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="w-9 h-9 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-center mb-3">
            <AlertCircle size={18} className="text-red-400" />
          </div>
          <p className="text-2xl font-bold text-white">R$ {overdue.toLocaleString('pt-BR')}</p>
          <p className="text-sm text-zinc-400 mt-0.5">Em atraso</p>
          <p className="text-xs text-red-400 mt-1">{STUDENT_PAYMENT_STATUS.filter(s => s.status === 'overdue').length} aluno</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="w-9 h-9 bg-zinc-700/50 border border-zinc-700 rounded-lg flex items-center justify-center mb-3">
            <Clock size={18} className="text-zinc-400" />
          </div>
          <p className="text-2xl font-bold text-white">R$ {current.expenses.toLocaleString('pt-BR')}</p>
          <p className="text-sm text-zinc-400 mt-0.5">Despesas</p>
          <p className="text-xs text-zinc-500 mt-1">academia, transporte</p>
        </div>
      </div>

      {/* Revenue chart */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h3 className="font-semibold text-white mb-5">Receita × Recebido (6 meses)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={FINANCIAL_DATA} barSize={18} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="month" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Legend wrapperStyle={{ color: '#a1a1aa', fontSize: 12 }} />
              <Bar dataKey="revenue" name="Faturado" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="received" name="Recebido" fill="#16a34a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Despesas" fill="#3f3f46" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Payment status table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-800">
          <h3 className="font-semibold text-white">Status de Pagamentos — Março 2026</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="px-5 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Aluno</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider hidden sm:table-cell">Plano</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Valor</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider hidden md:table-cell">Vencimento</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {STUDENT_PAYMENT_STATUS.map(s => (
              <tr key={s.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <img src={s.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                    <span className="text-sm text-white">{s.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 hidden sm:table-cell">
                  <span className="text-xs text-zinc-400">{s.plan}</span>
                </td>
                <td className="px-5 py-3">
                  <span className="text-sm font-semibold text-white">{s.status !== 'inactive' ? `R$ ${s.value.toLocaleString('pt-BR')}` : '—'}</span>
                </td>
                <td className="px-5 py-3 hidden md:table-cell">
                  <span className="text-xs text-zinc-400">{s.dueDate ? s.dueDate.split('-').reverse().join('/') : '—'}</span>
                </td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full
                    ${s.status === 'paid' ? 'bg-brand-500/10 text-brand-400'
                      : s.status === 'overdue' ? 'bg-red-500/10 text-red-400'
                      : 'bg-zinc-700/50 text-zinc-400'}`}>
                    {s.status === 'paid' ? <CheckCircle size={11} /> : s.status === 'overdue' ? <AlertCircle size={11} /> : <Clock size={11} />}
                    {s.status === 'paid' ? 'Pago' : s.status === 'overdue' ? 'Em atraso' : 'Inativo'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
