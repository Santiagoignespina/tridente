import UnidadCard from '@/components/unidades/UnidadCard'
import FiltrosSidebar from '@/components/unidades/FiltrosSidebar'
import { unidades } from '@/data/unidades'

export default function UnidadesPage() {
  return (
    <div className="min-h-screen bg-[#090d17] pt-16">
      {/* Header */}
      <div className="border-b border-[#1e2840] bg-[#0f1623]">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-white font-extrabold text-2xl uppercase tracking-wider mb-1">
            Unidades Disponibles
          </h1>
          <p className="text-[#8b9ab5] text-sm">{unidades.length} unidades encontradas</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="border-b border-[#1e2840] bg-[#090d17]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center gap-3 justify-between">
          <div className="flex flex-wrap gap-2">
            {['Todos', 'Camiones', 'Buses'].map(tipo => (
              <button
                key={tipo}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  tipo === 'Todos'
                    ? 'bg-[#00d4e8] text-[#090d17]'
                    : 'border border-[#1e2840] text-[#8b9ab5] hover:text-white hover:border-[#8b9ab5]/50'
                }`}
              >
                {tipo}
              </button>
            ))}
          </div>
          <select className="bg-[#0f1623] border border-[#1e2840] text-[#8b9ab5] text-sm rounded-lg px-4 py-2 cursor-pointer">
            <option>Más recientes</option>
            <option>Menor precio</option>
            <option>Mayor precio</option>
            <option>Menor km</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        <FiltrosSidebar />
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {unidades.map(u => (
              <UnidadCard key={u.id} u={u} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
