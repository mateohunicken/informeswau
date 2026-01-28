import { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [mode, setMode] = useState('personal') // 'personal' | 'business'
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [showAddModal, setShowAddModal] = useState(false)

  const toggleMode = () => setMode(m => m === 'personal' ? 'business' : 'personal')

  const accent = mode === 'personal'
    ? { bg: 'bg-indigo-600', bgLight: 'bg-indigo-50', bgMid: 'bg-indigo-100', text: 'text-indigo-600', border: 'border-indigo-200', ring: 'ring-indigo-500', gradient: 'from-indigo-600 to-violet-600', hex: '#6366f1', hexLight: '#eef2ff' }
    : { bg: 'bg-emerald-700', bgLight: 'bg-emerald-50', bgMid: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', ring: 'ring-emerald-600', gradient: 'from-slate-800 to-emerald-700', hex: '#047857', hexLight: '#ecfdf5' }

  return (
    <AppContext.Provider value={{ mode, toggleMode, accent, currentPage, setCurrentPage, showAddModal, setShowAddModal }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
