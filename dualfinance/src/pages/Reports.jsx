import { useApp } from '../context/AppContext'
import { personalCashflow, businessCashflow, personalTransactions, businessTransactions, categoryColors } from '../data/mockData'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

function formatCurrency(n) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(n)
}

export default function Reports() {
  const { mode, accent } = useApp()
  const cashflow = mode === 'personal' ? personalCashflow : businessCashflow
  const transactions = mode === 'personal' ? personalTransactions : businessTransactions

  // Category breakdown for expenses
  const expensesByCategory = {}
  transactions.filter(t => t.type === 'expense').forEach(t => {
    expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + Math.abs(t.amount)
  })
  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({
    name, value, color: categoryColors[name] || '#94a3b8'
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Reportes</h1>
        <p className="text-slate-400 text-sm mt-1">Análisis detallado de tus finanzas</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900 mb-1">Ingresos vs Gastos</h3>
          <p className="text-xs text-slate-400 mb-4">Comparativa mensual</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={cashflow} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 13 }} />
              <Bar dataKey="income" fill={accent.hex} radius={[6, 6, 0, 0]} name="Ingresos" />
              <Bar dataKey="expenses" fill="#f43f5e" radius={[6, 6, 0, 0]} name="Gastos" opacity={0.7} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900 mb-1">Gastos por categoría</h3>
          <p className="text-xs text-slate-400 mb-4">Distribución del gasto actual</p>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 13 }} formatter={(v) => formatCurrency(v)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-2">
            {pieData.map((d, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                <span className="capitalize">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
