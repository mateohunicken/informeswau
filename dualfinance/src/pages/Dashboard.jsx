import { useApp } from '../context/AppContext'
import { TrendingUp, TrendingDown, DollarSign, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { personalTransactions, businessTransactions, personalCashflow, businessCashflow, personalGoals, businessGoals, categoryColors } from '../data/mockData'
import * as Icons from 'lucide-react'

function formatCurrency(n) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.abs(n))
}

function StatCard({ title, value, change, positive, icon: Icon, accent }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500`} style={{ background: accent.hexLight }}>
          <Icon className="w-5 h-5" style={{ color: accent.hex }} />
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${positive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-500'}`}>
          {positive ? <ArrowUpRight className="w-3 h-3 inline mr-0.5" /> : <ArrowDownRight className="w-3 h-3 inline mr-0.5" />}
          {change}
        </span>
      </div>
      <div className="text-2xl font-bold text-slate-900 tracking-tight">{value}</div>
      <div className="text-sm text-slate-400 mt-1">{title}</div>
    </div>
  )
}

export default function Dashboard() {
  const { mode, accent } = useApp()
  const transactions = mode === 'personal' ? personalTransactions : businessTransactions
  const cashflow = mode === 'personal' ? personalCashflow : businessCashflow
  const goals = mode === 'personal' ? personalGoals : businessGoals

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0)
  const balance = totalIncome - totalExpenses

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">
          {mode === 'personal' ? 'Resumen de tus finanzas personales' : 'Resumen financiero del negocio'} · Enero 2026
        </p>
      </div>

      {/* Stats Bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Balance total" value={formatCurrency(balance)} change="+12.5%" positive icon={DollarSign} accent={accent} />
        <StatCard title="Ingresos" value={formatCurrency(totalIncome)} change="+8.2%" positive icon={TrendingUp} accent={accent} />
        <StatCard title="Gastos" value={formatCurrency(totalExpenses)} change="-3.1%" positive={false} icon={TrendingDown} accent={accent} />
      </div>

      {/* Bento Grid: Chart + Transactions + Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900 mb-1">Cashflow</h3>
          <p className="text-xs text-slate-400 mb-4">Ingresos vs gastos últimos 6 meses</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={cashflow}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={accent.hex} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={accent.hex} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 13 }} />
              <Area type="monotone" dataKey="income" stroke={accent.hex} strokeWidth={2.5} fill="url(#incomeGrad)" name="Ingresos" />
              <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} fill="url(#expenseGrad)" name="Gastos" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Goals */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4" style={{ color: accent.hex }} />
            <h3 className="text-sm font-semibold text-slate-900">Metas rápidas</h3>
          </div>
          <div className="space-y-4">
            {goals.map((g, i) => {
              const pct = Math.min(100, Math.round((g.current / g.target) * 100))
              return (
                <div key={i}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700">{g.name}</span>
                    <span className="text-slate-400">{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: accent.hex }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Últimas transacciones</h3>
        <div className="space-y-3">
          {transactions.slice(0, 6).map(t => {
            const LucideIcon = Icons[t.icon] || Icons.CircleDot
            const color = categoryColors[t.category] || '#94a3b8'
            return (
              <div key={t.id} className="flex items-center gap-4 py-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + '15' }}>
                  <LucideIcon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-800 truncate">{t.desc}</div>
                  <div className="text-xs text-slate-400">{t.date}</div>
                </div>
                <div className={`text-sm font-semibold ${t.amount > 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                  {t.amount > 0 ? '+' : '-'}{formatCurrency(t.amount)}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
