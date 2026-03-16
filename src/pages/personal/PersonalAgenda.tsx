import { useState } from 'react'
import { Clock, MapPin, Wifi, CheckCircle, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { MONTHLY_SCHEDULE } from '../../data/mockData'

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

function getCalendarDays(year: number, month: number) {
  const first = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: (number | null)[] = []
  for (let i = 0; i < first; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  return cells
}

export default function PersonalAgenda() {
  const today = new Date('2026-03-15')
  const [viewMonth, setViewMonth] = useState(() => today.getMonth())
  const [viewYear, setViewYear] = useState(() => today.getFullYear())
  const [selectedDay, setSelectedDay] = useState<number>(today.getDate())

  const cells = getCalendarDays(viewYear, viewMonth)

  const sessionDays = new Set(
    MONTHLY_SCHEDULE
      .filter(s => {
        const d = new Date(s.date)
        return d.getFullYear() === viewYear && d.getMonth() === viewMonth
      })
      .map(s => new Date(s.date).getDate())
  )

  const dayStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`
  const daySessions = MONTHLY_SCHEDULE.filter(s => s.date === dayStr)

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
    setSelectedDay(1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
    setSelectedDay(1)
  }

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Agenda</h1>
        <p className="text-zinc-400 text-sm mt-1">Sessões presenciais e online</p>
      </div>

      <div className="grid lg:grid-cols-[340px,1fr] gap-6">
        {/* Calendar */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <button onClick={prevMonth} className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white">
              <ChevronLeft size={18} />
            </button>
            <h3 className="text-sm font-semibold text-white">{MONTHS[viewMonth]} {viewYear}</h3>
            <button onClick={nextMonth} className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAYS.map(d => <div key={d} className="text-center text-xs text-zinc-600 font-medium py-1">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, i) => {
              if (!day) return <div key={`e${i}`} />
              const isToday = viewYear === today.getFullYear() && viewMonth === today.getMonth() && day === today.getDate()
              const isSelected = day === selectedDay
              const hasSessions = sessionDays.has(day)
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`relative aspect-square flex items-center justify-center text-sm rounded-lg transition-colors font-medium
                    ${isSelected ? 'bg-brand-500 text-white' : isToday ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}
                >
                  {day}
                  {hasSessions && !isSelected && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-400 rounded-full" />
                  )}
                </button>
              )
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center gap-2 text-xs text-zinc-500">
            <span className="w-2 h-2 bg-brand-400 rounded-full" /> Dia com sessões
          </div>
        </div>

        {/* Day sessions */}
        <div>
          <h3 className="text-sm font-semibold text-zinc-400 mb-3">
            {selectedDay}/{viewMonth + 1}/{viewYear} — {daySessions.length} sessão{daySessions.length !== 1 ? 'ões' : ''}
          </h3>
          {daySessions.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center">
              <p className="text-zinc-500 text-sm">Nenhuma sessão agendada para este dia.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {daySessions.sort((a, b) => a.time.localeCompare(b.time)).map(session => (
                <div key={session.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 text-center shrink-0">
                      <p className="text-lg font-black text-brand-400">{session.time}</p>
                      <p className="text-xs text-zinc-500">{session.duration}min</p>
                    </div>
                    <div className="w-px h-10 bg-zinc-700 shrink-0" />
                    <img src={session.alunoAvatar} alt="" className="w-10 h-10 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white">{session.alunoName}</p>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        {session.type === 'presencial' ? (
                          <span className="flex items-center gap-1 text-xs text-zinc-400"><MapPin size={12} />{session.location}</span>
                        ) : (
                          <span className="flex items-center gap-1 text-xs text-blue-400"><Wifi size={12} />Online · {session.location}</span>
                        )}
                        <span className="text-xs text-zinc-500 hidden sm:block truncate">{session.address}</span>
                      </div>
                    </div>
                    <span className={`flex items-center gap-1 text-xs font-medium shrink-0 px-2 py-1 rounded-full
                      ${session.status === 'confirmed' ? 'bg-brand-500/10 text-brand-400' : 'bg-amber-500/10 text-amber-400'}`}>
                      {session.status === 'confirmed' ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                      {session.status === 'confirmed' ? 'Confirmada' : 'Pendente'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Upcoming sessions */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-zinc-400 mb-3">Próximas sessões</h3>
            <div className="space-y-2">
              {MONTHLY_SCHEDULE.filter(s => s.date > dayStr).slice(0, 5).map(session => (
                <div key={session.id} className="flex items-center gap-3 bg-zinc-900/60 border border-zinc-800 rounded-lg px-4 py-2.5">
                  <img src={session.alunoAvatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                  <span className="text-sm text-zinc-300 flex-1">{session.alunoName}</span>
                  <span className="flex items-center gap-1 text-xs text-zinc-500"><Clock size={11} />{session.date.split('-').reverse().join('/')} · {session.time}</span>
                  {session.type === 'online' && <Wifi size={13} className="text-blue-400" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
