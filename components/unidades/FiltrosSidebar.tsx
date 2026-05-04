import { marcas, zonas } from '@/data/unidades'

export default function FiltrosSidebar() {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0 space-y-4">
      {/* Tipo */}
      <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-5">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Tipo de unidad</h3>
        <div className="space-y-2">
          {[
            { value: '', label: 'Todos' },
            { value: 'camion', label: '🚛 Camiones' },
            { value: 'bus', label: '🚌 Buses' },
          ].map(opt => (
            <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-4 h-4 rounded border border-[#1e2840] group-hover:border-[#00d4e8]/50 bg-[#090d17] flex-shrink-0" />
              <span className="text-[#8b9ab5] group-hover:text-white text-sm transition-colors">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Marca */}
      <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-5">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Marca</h3>
        <div className="space-y-2">
          {marcas.map(marca => (
            <label key={marca} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-4 h-4 rounded border border-[#1e2840] group-hover:border-[#00d4e8]/50 bg-[#090d17] flex-shrink-0" />
              <span className="text-[#8b9ab5] group-hover:text-white text-sm transition-colors">{marca}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Zona */}
      <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-5">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Zona</h3>
        <div className="space-y-2">
          {zonas.map(zona => (
            <label key={zona} className="flex items-center gap-3 cursor-pointer group">
              <div className="w-4 h-4 rounded border border-[#1e2840] group-hover:border-[#00d4e8]/50 bg-[#090d17] flex-shrink-0" />
              <span className="text-[#8b9ab5] group-hover:text-white text-sm transition-colors">{zona}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Precio */}
      <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-5">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Precio (USD)</h3>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Mín"
            className="flex-1 bg-[#090d17] border border-[#1e2840] rounded-lg px-3 py-2 text-white text-sm placeholder-[#8b9ab5] w-0"
          />
          <input
            type="number"
            placeholder="Máx"
            className="flex-1 bg-[#090d17] border border-[#1e2840] rounded-lg px-3 py-2 text-white text-sm placeholder-[#8b9ab5] w-0"
          />
        </div>
      </div>

      {/* Año */}
      <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-5">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Año</h3>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Desde"
            className="flex-1 bg-[#090d17] border border-[#1e2840] rounded-lg px-3 py-2 text-white text-sm placeholder-[#8b9ab5] w-0"
          />
          <input
            type="number"
            placeholder="Hasta"
            className="flex-1 bg-[#090d17] border border-[#1e2840] rounded-lg px-3 py-2 text-white text-sm placeholder-[#8b9ab5] w-0"
          />
        </div>
      </div>

      {/* Kilometraje */}
      <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-5">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Kilometraje</h3>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Mín"
            className="flex-1 bg-[#090d17] border border-[#1e2840] rounded-lg px-3 py-2 text-white text-sm placeholder-[#8b9ab5] w-0"
          />
          <input
            type="number"
            placeholder="Máx"
            className="flex-1 bg-[#090d17] border border-[#1e2840] rounded-lg px-3 py-2 text-white text-sm placeholder-[#8b9ab5] w-0"
          />
        </div>
      </div>

      {/* Financiacion */}
      <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-5">
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className="w-4 h-4 rounded border border-[#00d4e8]/50 bg-[#00d4e8]/10 flex-shrink-0 flex items-center justify-center">
            <svg width="10" height="10" fill="none" stroke="#00d4e8" strokeWidth="3" viewBox="0 0 24 24">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-white text-sm font-medium">Solo con financiación</span>
        </label>
      </div>

      {/* Apply */}
      <button className="w-full bg-[#00d4e8] hover:bg-[#00eeff] text-[#090d17] font-bold py-3 rounded-xl text-sm transition-colors">
        Aplicar filtros
      </button>
      <button className="w-full border border-[#1e2840] hover:border-[#8b9ab5]/50 text-[#8b9ab5] hover:text-white py-2.5 rounded-xl text-sm transition-colors">
        Limpiar filtros
      </button>
    </aside>
  )
}
