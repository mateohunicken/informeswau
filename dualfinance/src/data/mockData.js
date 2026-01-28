export const personalTransactions = [
  { id: 1, desc: 'Salario Mensual', amount: 3200, type: 'income', category: 'salary', date: '2026-01-15', icon: 'Briefcase' },
  { id: 2, desc: 'Supermercado Carrefour', amount: -142.50, type: 'expense', category: 'food', date: '2026-01-18', icon: 'ShoppingCart' },
  { id: 3, desc: 'Netflix', amount: -15.99, type: 'expense', category: 'entertainment', date: '2026-01-20', icon: 'Tv' },
  { id: 4, desc: 'Freelance diseño', amount: 450, type: 'income', category: 'freelance', date: '2026-01-21', icon: 'Palette' },
  { id: 5, desc: 'Alquiler', amount: -850, type: 'expense', category: 'housing', date: '2026-01-01', icon: 'Home' },
  { id: 6, desc: 'Gimnasio', amount: -39.99, type: 'expense', category: 'health', date: '2026-01-05', icon: 'Dumbbell' },
  { id: 7, desc: 'Gasolina', amount: -65, type: 'expense', category: 'transport', date: '2026-01-12', icon: 'Car' },
  { id: 8, desc: 'Spotify', amount: -9.99, type: 'expense', category: 'entertainment', date: '2026-01-22', icon: 'Music' },
  { id: 9, desc: 'Transferencia amigo', amount: 120, type: 'income', category: 'other', date: '2026-01-23', icon: 'ArrowDownLeft' },
  { id: 10, desc: 'Farmacia', amount: -28.40, type: 'expense', category: 'health', date: '2026-01-24', icon: 'Heart' },
]

export const businessTransactions = [
  { id: 1, desc: 'Factura Cliente Alpha Corp', amount: 12500, type: 'income', category: 'invoice', date: '2026-01-10', icon: 'FileText' },
  { id: 2, desc: 'AWS Hosting', amount: -340, type: 'expense', category: 'infrastructure', date: '2026-01-12', icon: 'Cloud' },
  { id: 3, desc: 'Nóminas equipo', amount: -8200, type: 'expense', category: 'payroll', date: '2026-01-15', icon: 'Users' },
  { id: 4, desc: 'Factura Cliente Beta Ltd', amount: 7800, type: 'income', category: 'invoice', date: '2026-01-17', icon: 'FileText' },
  { id: 5, desc: 'Licencia Figma Teams', amount: -75, type: 'expense', category: 'software', date: '2026-01-18', icon: 'Layers' },
  { id: 6, desc: 'Google Ads', amount: -1200, type: 'expense', category: 'marketing', date: '2026-01-19', icon: 'Megaphone' },
  { id: 7, desc: 'Consultoría estratégica', amount: 3500, type: 'income', category: 'consulting', date: '2026-01-20', icon: 'Lightbulb' },
  { id: 8, desc: 'Suministros oficina', amount: -185, type: 'expense', category: 'office', date: '2026-01-21', icon: 'Package' },
  { id: 9, desc: 'Seguro empresarial', amount: -420, type: 'expense', category: 'insurance', date: '2026-01-22', icon: 'Shield' },
  { id: 10, desc: 'Factura Cliente Gamma SA', amount: 5200, type: 'income', category: 'invoice', date: '2026-01-25', icon: 'FileText' },
]

export const personalCashflow = [
  { month: 'Ago', income: 3200, expenses: 1800 },
  { month: 'Sep', income: 3400, expenses: 2100 },
  { month: 'Oct', income: 3200, expenses: 1650 },
  { month: 'Nov', income: 3650, expenses: 2200 },
  { month: 'Dic', income: 3800, expenses: 2800 },
  { month: 'Ene', income: 3770, expenses: 1151 },
]

export const businessCashflow = [
  { month: 'Ago', income: 22000, expenses: 15000 },
  { month: 'Sep', income: 18500, expenses: 14200 },
  { month: 'Oct', income: 27000, expenses: 16800 },
  { month: 'Nov', income: 24000, expenses: 17500 },
  { month: 'Dic', income: 31000, expenses: 19000 },
  { month: 'Ene', income: 29000, expenses: 10420 },
]

export const personalGoals = [
  { name: 'Fondo de emergencia', current: 4200, target: 6000 },
  { name: 'Vacaciones verano', current: 1100, target: 2500 },
  { name: 'MacBook nuevo', current: 800, target: 1800 },
]

export const businessGoals = [
  { name: 'Q1 Revenue Target', current: 29000, target: 50000 },
  { name: 'Reducir costos 10%', current: 7, target: 10 },
  { name: 'Reserva operativa', current: 18000, target: 30000 },
]

export const personalBudgets = [
  { category: 'Alimentación', spent: 320, limit: 500, icon: 'ShoppingCart', color: '#f59e0b' },
  { category: 'Entretenimiento', spent: 85, limit: 150, icon: 'Tv', color: '#8b5cf6' },
  { category: 'Transporte', spent: 130, limit: 200, icon: 'Car', color: '#0ea5e9' },
  { category: 'Salud', spent: 68, limit: 100, icon: 'Heart', color: '#f43f5e' },
  { category: 'Vivienda', spent: 850, limit: 850, icon: 'Home', color: '#6366f1' },
]

export const businessInvoices = [
  { id: 'INV-001', client: 'Alpha Corp', amount: 12500, status: 'paid', date: '2026-01-10', due: '2026-02-10' },
  { id: 'INV-002', client: 'Beta Ltd', amount: 7800, status: 'paid', date: '2026-01-17', due: '2026-02-17' },
  { id: 'INV-003', client: 'Gamma SA', amount: 5200, status: 'pending', date: '2026-01-25', due: '2026-02-25' },
  { id: 'INV-004', client: 'Delta Inc', amount: 9400, status: 'overdue', date: '2025-12-15', due: '2026-01-15' },
  { id: 'INV-005', client: 'Epsilon GmbH', amount: 3100, status: 'draft', date: '2026-01-27', due: '2026-02-27' },
]

export const categoryColors = {
  salary: '#6366f1', food: '#f59e0b', entertainment: '#8b5cf6', freelance: '#10b981',
  housing: '#0ea5e9', health: '#f43f5e', transport: '#64748b', other: '#94a3b8',
  invoice: '#047857', infrastructure: '#0ea5e9', payroll: '#6366f1', software: '#8b5cf6',
  marketing: '#f59e0b', consulting: '#10b981', office: '#64748b', insurance: '#f43f5e',
  music: '#8b5cf6',
}
