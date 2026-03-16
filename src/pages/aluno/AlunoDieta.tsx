import { useState } from 'react'
import { ChevronDown, Flame, Beef, Wheat } from 'lucide-react'
import { MEAL_PLAN } from '../../data/mockData'

function MacroBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs text-zinc-400">{label}</span>
        <span className="text-xs font-semibold text-white">{value}g</span>
      </div>
      <div className="h-2 bg-zinc-800 rounded-full">
        <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
}

export default function AlunoDieta() {
  const plan = MEAL_PLAN
  const [expanded, setExpanded] = useState<string | null>('meal1')

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Minha Dieta</h1>
        <p className="text-zinc-400 text-sm mt-1">{plan.name}</p>
      </div>

      {/* Daily summary */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h3 className="font-semibold text-white mb-4">Meta Diária de Macros</h3>
        <div className="grid grid-cols-4 gap-4 mb-5">
          <div className="text-center">
            <p className="text-2xl font-black text-white">{plan.calories}</p>
            <p className="text-xs text-zinc-500 mt-0.5">kcal</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-blue-400">{plan.protein}g</p>
            <p className="text-xs text-zinc-500 mt-0.5">Proteína</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-amber-400">{plan.carbs}g</p>
            <p className="text-xs text-zinc-500 mt-0.5">Carboidrato</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-orange-400">{plan.fat}g</p>
            <p className="text-xs text-zinc-500 mt-0.5">Gordura</p>
          </div>
        </div>
        <div className="space-y-2">
          <MacroBar label="Proteína" value={plan.protein} max={300} color="#3b82f6" />
          <MacroBar label="Carboidrato" value={plan.carbs} max={400} color="#eab308" />
          <MacroBar label="Gordura" value={plan.fat} max={150} color="#f97316" />
        </div>
      </div>

      {/* Meals */}
      <div className="space-y-3">
        {plan.meals.map(meal => (
          <div key={meal.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === meal.id ? null : meal.id)}
              className="w-full flex items-center gap-3 p-4 text-left hover:bg-zinc-800/40 transition-colors"
            >
              <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-brand-400">{meal.time}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{meal.name}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="flex items-center gap-1 text-xs text-orange-400"><Flame size={10} />{meal.totalCalories} kcal</span>
                  <span className="flex items-center gap-1 text-xs text-blue-400"><Beef size={10} />{meal.totalProtein}g prot</span>
                  <span className="flex items-center gap-1 text-xs text-amber-400"><Wheat size={10} />{meal.totalCarbs}g carb</span>
                </div>
              </div>
              <span className="text-xs text-zinc-500">{meal.items.length} itens</span>
              <ChevronDown size={16} className={`text-zinc-500 transition-transform ${expanded === meal.id ? 'rotate-180' : ''}`} />
            </button>
            {expanded === meal.id && (
              <div className="border-t border-zinc-800">
                <table className="w-full">
                  <thead>
                    <tr className="bg-zinc-800/50">
                      <th className="px-4 py-2 text-left text-xs text-zinc-500">Alimento</th>
                      <th className="px-4 py-2 text-left text-xs text-zinc-500 hidden sm:table-cell">Qtd</th>
                      <th className="px-4 py-2 text-right text-xs text-zinc-500">Kcal</th>
                      <th className="px-4 py-2 text-right text-xs text-zinc-500 hidden sm:table-cell">Prot</th>
                      <th className="px-4 py-2 text-right text-xs text-zinc-500 hidden sm:table-cell">Carb</th>
                      <th className="px-4 py-2 text-right text-xs text-zinc-500 hidden md:table-cell">Gord</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {meal.items.map((item, i) => (
                      <tr key={i} className="hover:bg-zinc-800/20">
                        <td className="px-4 py-2.5 text-sm text-zinc-300">{item.name}</td>
                        <td className="px-4 py-2.5 text-xs text-zinc-500 hidden sm:table-cell">{item.quantity}</td>
                        <td className="px-4 py-2.5 text-xs text-right text-zinc-300">{item.calories}</td>
                        <td className="px-4 py-2.5 text-xs text-right text-blue-400 hidden sm:table-cell">{item.protein}g</td>
                        <td className="px-4 py-2.5 text-xs text-right text-amber-400 hidden sm:table-cell">{item.carbs}g</td>
                        <td className="px-4 py-2.5 text-xs text-right text-orange-400 hidden md:table-cell">{item.fat}g</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-zinc-800/30 font-semibold">
                      <td className="px-4 py-2 text-xs text-zinc-400" colSpan={2}>Total da refeição</td>
                      <td className="px-4 py-2 text-xs text-right text-white">{meal.totalCalories}</td>
                      <td className="px-4 py-2 text-xs text-right text-blue-400 hidden sm:table-cell">{meal.totalProtein}g</td>
                      <td className="px-4 py-2 text-xs text-right text-amber-400 hidden sm:table-cell">{meal.totalCarbs}g</td>
                      <td className="px-4 py-2 text-xs text-right text-orange-400 hidden md:table-cell">{meal.totalFat}g</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
