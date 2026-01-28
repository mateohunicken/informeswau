import { AppProvider, useApp } from './context/AppContext'
import Sidebar from './components/Sidebar'
import AddTransactionModal from './components/AddTransactionModal'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Budgets from './pages/Budgets'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import { Plus } from 'lucide-react'

function PageRouter() {
  const { currentPage } = useApp()
  switch (currentPage) {
    case 'dashboard': return <Dashboard />
    case 'transactions': return <Transactions />
    case 'budgets':
    case 'invoices': return <Budgets />
    case 'reports': return <Reports />
    case 'settings': return <Settings />
    default: return <Dashboard />
  }
}

function Layout() {
  const { accent, setShowAddModal } = useApp()
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 ml-72 p-8 max-w-6xl">
        <PageRouter />
      </main>
      {/* FAB */}
      <button
        onClick={() => setShowAddModal(true)}
        className={`fixed bottom-8 right-8 w-14 h-14 rounded-2xl shadow-lg hover:shadow-xl text-white flex items-center justify-center bg-gradient-to-br ${accent.gradient} transition-all duration-500 hover:scale-105 z-20`}
      >
        <Plus className="w-6 h-6" />
      </button>
      <AddTransactionModal />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  )
}
