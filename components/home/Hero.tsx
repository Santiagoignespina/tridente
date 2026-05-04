import Link from 'next/link'

const quickActions = [
  { label: 'Ver Camiones', href: '/unidades?tipo=camion', icon: '🚛' },
  { label: 'Ver Buses', href: '/unidades?tipo=bus', icon: '🚌' },
  { label: 'Ver por zona', href: '#zona', icon: '📍' },
  { label: 'Financiación', href: '#financiacion', icon: '💰' },
]

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&q=80')" }}
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090d17] via-[#090d17]/85 to-[#090d17]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090d17] via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
            CAMIONES Y BUSES
            <br />
            <span className="text-[#00d4e8]">EN VENTA EN TODO</span>
            <br />
            EL PAÍS
          </h1>
          <p className="text-[#8b9ab5] text-lg mb-8">
            Publicá tu unidad y conectá con compradores reales.
          </p>

          {/* Search bar */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-2 flex flex-col sm:flex-row gap-2 mb-6">
            <select className="flex-1 bg-white text-gray-800 rounded-lg px-4 py-3 text-sm font-medium cursor-pointer">
              <option value="">🚛 Tipo de unidad</option>
              <option value="camion">Camión</option>
              <option value="bus">Bus</option>
            </select>
            <select className="flex-1 bg-white text-gray-800 rounded-lg px-4 py-3 text-sm font-medium cursor-pointer">
              <option value="">🏷️ Marca</option>
              <option>Scania</option>
              <option>Volvo</option>
              <option>Mercedes Benz</option>
              <option>DAF</option>
              <option>Iveco</option>
              <option>Marcopolo</option>
            </select>
            <Link
              href="/unidades"
              className="bg-[#00d4e8] hover:bg-[#00eeff] text-[#090d17] font-bold px-6 py-3 rounded-lg text-sm flex items-center gap-2 justify-center transition-colors whitespace-nowrap"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35" strokeLinecap="round"/>
              </svg>
              Buscar unidades
            </Link>
          </div>

          {/* Quick actions */}
          <div className="flex flex-wrap gap-2">
            {quickActions.map(action => (
              <Link
                key={action.href}
                href={action.href}
                className="flex items-center gap-2 border border-[#1e2840] bg-[#0f1623]/80 hover:border-[#00d4e8]/50 hover:bg-[#00d4e8]/5 text-white text-sm px-4 py-2.5 rounded-lg transition-all"
              >
                <span>{action.icon}</span>
                {action.label}
              </Link>
            ))}
            <Link
              href="/publicar"
              className="flex items-center gap-2 bg-[#00d4e8]/10 border border-[#00d4e8]/50 hover:bg-[#00d4e8]/20 text-[#00d4e8] font-semibold text-sm px-4 py-2.5 rounded-lg transition-all"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8" strokeLinecap="round"/>
              </svg>
              Publicar unidad
              <span className="text-[10px] text-[#00d4e8]/70 block leading-none">Vendé tu unidad hoy</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
