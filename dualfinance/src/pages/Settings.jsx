import { useApp } from '../context/AppContext'
import { User, Bell, Shield, Palette, Globe, CreditCard } from 'lucide-react'

const sections = [
  { icon: User, title: 'Perfil', desc: 'Información personal y preferencias de cuenta' },
  { icon: Bell, title: 'Notificaciones', desc: 'Alertas de gastos, metas y recordatorios' },
  { icon: CreditCard, title: 'Métodos de pago', desc: 'Tarjetas y cuentas bancarias vinculadas' },
  { icon: Shield, title: 'Seguridad', desc: 'Contraseña, 2FA y sesiones activas' },
  { icon: Palette, title: 'Apariencia', desc: 'Tema, idioma y preferencias visuales' },
  { icon: Globe, title: 'Moneda y región', desc: 'Moneda predeterminada y formato de fecha' },
]

export default function SettingsPage() {
  const { accent } = useApp()
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Configuración</h1>
        <p className="text-slate-400 text-sm mt-1">Gestiona tu cuenta y preferencias</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500" style={{ background: accent.hexLight }}>
                  <Icon className="w-5 h-5" style={{ color: accent.hex }} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800 group-hover:text-slate-900">{s.title}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{s.desc}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
