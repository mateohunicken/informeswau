import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { X, TrendingUp, TrendingDown } from 'lucide-react'

export default function AddTransactionModal() {
  const { showAddModal, setShowAddModal, accent, mode } = useApp()
  const [type, setType] = useState('expense')

  if (!showAddModal) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-in">
        <div className={`h-1 bg-gradient-to-r ${accent.gradient}`} />
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">Nueva transacción</h2>
            <button onClick={() => setShowAddModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Type toggle */}
          <div className="flex gap-2 mb-5">
            {[
              { val: 'expense', label: 'Gasto', Icon: TrendingDown, color: 'rose' },
              { val: 'income', label: 'Ingreso', Icon: TrendingUp, color: 'emerald' },
            ].map(({ val, label, Icon, color }) => (
              <button
                key={val}
                onClick={() => setType(val)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  type === val
                    ? `bg-${color}-50 text-${color}-600 ring-1 ring-${color}-200`
                    : 'bg-slate-50 text-slate-400'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>

          {/* Fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">Descripción</label>
              <input className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:${accent.ring} focus:border-transparent transition-all`} placeholder={mode === 'personal' ? 'Ej: Supermercado' : 'Ej: Factura cliente'} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">Monto</label>
              <input type="number" className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:${accent.ring} focus:border-transparent transition-all`} placeholder="0.00" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">Categoría</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white">
                {mode === 'personal'
                  ? ['Alimentación', 'Entretenimiento', 'Transporte', 'Salud', 'Vivienda', 'Otros'].map(c => <option key={c}>{c}</option>)
                  : ['Facturación', 'Infraestructura', 'Nóminas', 'Marketing', 'Software', 'Otros'].map(c => <option key={c}>{c}</option>)
                }
              </select>
            </div>
          </div>

          <button className={`w-full mt-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r ${accent.gradient} hover:opacity-90 transition-all duration-300 shadow-lg`}>
            Registrar {type === 'expense' ? 'Gasto' : 'Ingreso'}
          </button>
        </div>
      </div>
    </div>
  )
}
