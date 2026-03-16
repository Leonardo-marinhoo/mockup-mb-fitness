import { useNavigate } from 'react-router-dom'
import { Dumbbell, UserCheck, ArrowRight, Zap, Users, TrendingUp, Shield } from 'lucide-react'
import Logo from '../components/Logo'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800/60 px-6 py-4 flex items-center justify-between">
        <Logo size="md" />
        <span className="text-xs text-zinc-500 border border-zinc-800 rounded-full px-3 py-1">MVP · Demo</span>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-8">
          <Zap size={14} className="fill-brand-400" />
          Plataforma Fitness Inteligente
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">
          Bem-vindo à{' '}
          <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
            MB Fitness
          </span>
        </h1>
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mb-12">
          A plataforma que centraliza toda a operação do personal trainer e conecta
          alunos em uma experiência fitness completa.
        </p>

        {/* App cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
          {/* Personal card */}
          <button
            onClick={() => navigate('/personal')}
            className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-left hover:border-brand-500/50 hover:bg-zinc-900/80 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center mb-5">
                <UserCheck size={28} className="text-brand-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">App Personal</h2>
              <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                Gerencie seus alunos, fichas de treino, agenda e financeiro em um painel completo.
              </p>
              <ul className="space-y-2 mb-8">
                {['Dashboard com métricas', 'Gestão de alunos e fichas', 'Agenda de sessões', 'Controle financeiro', 'Chat e feed'].map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-brand-400 font-semibold text-sm group-hover:gap-3 transition-all">
                Acessar como Personal <ArrowRight size={16} />
              </div>
            </div>
          </button>

          {/* Aluno card */}
          <button
            onClick={() => navigate('/aluno')}
            className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-left hover:border-blue-500/50 hover:bg-zinc-900/80 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center mb-5">
                <Dumbbell size={28} className="text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">App Aluno</h2>
              <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                Acompanhe sua evolução, treinos, dieta e conecte-se com outros alunos MB Fitness.
              </p>
              <ul className="space-y-2 mb-8">
                {['Treinos e fichas completas', 'Dieta com macros', 'Gráficos de evolução', 'Objetivos e metas', 'Feed social fitness'].map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm group-hover:gap-3 transition-all">
                Acessar como Aluno <ArrowRight size={16} />
              </div>
            </div>
          </button>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg w-full">
          {[
            { icon: Users, value: '10', label: 'Alunos Ativos' },
            { icon: TrendingUp, value: '+87%', label: 'Evolução Média' },
            { icon: Shield, value: '5★', label: 'Satisfação' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <Icon size={20} className="text-brand-500" />
              <span className="text-2xl font-black text-white">{value}</span>
              <span className="text-xs text-zinc-500 text-center">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-6 py-4 text-center text-xs text-zinc-600">
        © 2026 MB Fitness · Matheus Brigagão · CREF 123456-G/SP
      </footer>
    </div>
  )
}
