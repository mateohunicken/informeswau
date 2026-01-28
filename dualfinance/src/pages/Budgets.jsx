import { useApp } from '../context/AppContext'
import { personalBudgets, businessInvoices } from '../data/mockData'
import * as Icons from 'lucide-react'
import { CheckCircle2, Clock, AlertTriangle, FileEdit } from 'lucide-react'

function formatCurrency(n) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(n)
}

function PersonalBudgets() {
  const { accent } = useApp()
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Presupuestos</h1>
        <p className="text-slate-400 text-sm mt-1">Control de gastos por categoría</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {personalBudgets.map((b, i) => {
          const pct = Math.round((b.spent / b.limit) * 100)
          const LucideIcon = Icons[b.icon] || Icons.CircleDot
          const overBudget = pct >= 95
          return (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: b.color + '15' }}>
                  <LucideIcon className="w-5 h-5" style={{ color: b.color }} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-slate-800">{b.category}</div>
                  <div className="text-xs text-slate-400">{formatCurrency(b.spent)} de {formatCurrency(b.limit)}</div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${overBudget ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-600'}`}>
                  {pct}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(pct, 100)}%`, background: overBudget ? '#f43f5e' : b.color }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const statusConfig = {
  paid: { label: 'Pagada', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  pending: { label: 'Pendiente', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  overdue: { label: 'Vencida', icon: AlertTriangle, color: 'text-rose-500', bg: 'bg-rose-50' },
  draft: { label: 'Borrador', icon: FileEdit, color: 'text-slate-500', bg: 'bg-slate-100' },
}

function BusinessInvoices() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Facturas</h1>
        <p className="text-slate-400 text-sm mt-1">Gestión de facturación del negocio</p>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-5 gap-4 px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
          <div>Factura</div><div>Cliente</div><div>Monto</div><div>Vencimiento</div><div>Estado</div>
        </div>
        {businessInvoices.map(inv => {
          const st = statusConfig[inv.status]
          const StIcon = st.icon
          return (
            <div key={inv.id} className="grid grid-cols-5 gap-4 items-center px-6 py-4 hover:bg-slate-50/50 transition-colors border-b border-slate-50 last:border-0">
              <div className="text-sm font-semibold text-slate-800">{inv.id}</div>
              <div className="text-sm text-slate-600">{inv.client}</div>
              <div className="text-sm font-semibold text-slate-800">{formatCurrency(inv.amount)}</div>
              <div className="text-sm text-slate-400">{inv.due}</div>
              <div className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${st.bg} ${st.color} w-fit`}>
                <StIcon className="w-3.5 h-3.5" /> {st.label}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Budgets() {
  const { mode } = useApp()
  return mode === 'personal' ? <PersonalBudgets /> : <BusinessInvoices />
}
