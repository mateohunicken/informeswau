import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { personalTransactions, businessTransactions, categoryColors } from '../data/mockData'
import { Search, Filter } from 'lucide-react'
import * as Icons from 'lucide-react'

function formatCurrency(n) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(Math.abs(n))
}

export default function Transactions() {
  const { mode, accent } = useApp()
  const allTx = mode === 'personal' ? personalTransactions : businessTransactions
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')

  const filtered = allTx.filter(t => {
    if (filterType !== 'all' && t.type !== filterType) return false
    if (search && !t.desc.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Transacciones</h1>
        <p className="text-slate-400 text-sm mt-1">Historial completo de movimientos</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 transition-all"
            placeholder="Buscar transacción..."
          />
        </div>
        <div className="flex gap-2">
          {[{ val: 'all', label: 'Todos' }, { val: 'income', label: 'Ingresos' }, { val: 'expense', label: 'Gastos' }].map(f => (
            <button
              key={f.val}
              onClick={() => setFilterType(f.val)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                filterType === f.val
                  ? `${accent.bgLight} ${accent.text} ring-1 ${accent.border}`
                  : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="divide-y divide-slate-50">
          {filtered.map(t => {
            const LucideIcon = Icons[t.icon] || Icons.CircleDot
            const color = categoryColors[t.category] || '#94a3b8'
            return (
              <div key={t.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/50 transition-colors">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: color + '12' }}>
                  <LucideIcon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-800">{t.desc}</div>
                  <div className="text-xs text-slate-400 mt-0.5 capitalize">{t.category}</div>
                </div>
                <div className="text-xs text-slate-400 hidden sm:block">{t.date}</div>
                <div className={`text-sm font-semibold min-w-[90px] text-right ${t.amount > 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                  {t.amount > 0 ? '+' : '-'}{formatCurrency(t.amount)}
                </div>
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div className="py-12 text-center text-slate-400 text-sm">No se encontraron transacciones</div>
          )}
        </div>
      </div>
    </div>
  )
}
