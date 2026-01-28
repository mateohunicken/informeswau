import { useApp } from '../context/AppContext'
import {
  LayoutDashboard, ArrowLeftRight, PieChart, BarChart3, Settings,
  FileText, Receipt, Wallet, Building2, User, ChevronRight
} from 'lucide-react'

const personalNav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transacciones', icon: ArrowLeftRight },
  { id: 'budgets', label: 'Presupuestos', icon: PieChart },
  { id: 'reports', label: 'Reportes', icon: BarChart3 },
  { id: 'settings', label: 'Configuración', icon: Settings },
]

const businessNav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transacciones', icon: ArrowLeftRight },
  { id: 'invoices', label: 'Facturas', icon: FileText },
  { id: 'reports', label: 'Reportes', icon: BarChart3 },
  { id: 'settings', label: 'Configuración', icon: Settings },
]

export default function Sidebar() {
  const { mode, toggleMode, accent, currentPage, setCurrentPage } = useApp()
  const nav = mode === 'personal' ? personalNav : businessNav

  return (
    <aside className="w-72 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-30">
      {/* Logo */}
      <div className="px-6 py-6 flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accent.gradient} flex items-center justify-center transition-all duration-500`}>
          <Wallet className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">DualFinance</span>
      </div>

      {/* Mode Switch */}
      <div className="mx-4 mb-6">
        <button
          onClick={toggleMode}
          className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all duration-500 ${
            mode === 'personal'
              ? 'bg-indigo-50 border-indigo-200'
              : 'bg-emerald-50 border-emerald-200'
          }`}
        >
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500 ${
            mode === 'personal' ? 'bg-indigo-600' : 'bg-emerald-700'
          }`}>
            {mode === 'personal' ? <User className="w-5 h-5 text-white" /> : <Building2 className="w-5 h-5 text-white" />}
          </div>
          <div className="flex-1 text-left">
            <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">Modo</div>
            <div className={`text-sm font-semibold transition-colors duration-500 ${accent.text}`}>
              {mode === 'personal' ? 'Personal' : 'Negocio'}
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {nav.map(item => {
          const Icon = item.icon
          const active = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                active
                  ? `${accent.bgLight} ${accent.text}`
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.2 : 1.8} />
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center">
            <User className="w-4 h-4 text-slate-600" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-900">Mateo H.</div>
            <div className="text-xs text-slate-400">Plan Premium</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
