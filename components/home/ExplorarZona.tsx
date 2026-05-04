import Link from 'next/link'

const provincias = [
  'Buenos Aires',
  'Córdoba',
  'Santa Fe',
  'Mendoza',
  'Tucumán',
  'Entre Ríos',
]

export default function ExplorarZona() {
  return (
    <div id="zona" className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-8 flex flex-col md:flex-row gap-8">
      {/* Map */}
      <div className="flex-shrink-0 flex items-center justify-center w-full md:w-48">
        <svg viewBox="0 0 200 280" className="w-40 opacity-80" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Simplified Argentina outline */}
          <path
            d="M90 10 L130 8 L145 20 L150 40 L140 55 L155 70 L160 90 L150 110 L155 130 L145 155 L130 170 L120 195 L110 220 L100 250 L90 270 L85 250 L80 225 L72 200 L65 175 L60 155 L50 135 L45 110 L50 90 L60 70 L55 50 L65 30 L80 18 Z"
            stroke="#1e2840"
            strokeWidth="1.5"
            fill="#0a0d17"
          />
          {/* Province dots with glow */}
          {[
            { cx: 100, cy: 180, label: 'Buenos Aires' },
            { cx: 105, cy: 145, label: 'Córdoba' },
            { cx: 95, cy: 155, label: 'Santa Fe' },
            { cx: 72, cy: 115, label: 'Mendoza' },
            { cx: 108, cy: 118, label: 'Tucumán' },
            { cx: 112, cy: 165, label: 'Entre Ríos' },
          ].map(dot => (
            <g key={dot.label}>
              <circle cx={dot.cx} cy={dot.cy} r="8" fill="#00d4e8" opacity="0.08"/>
              <circle cx={dot.cx} cy={dot.cy} r="4" fill="#00d4e8" opacity="0.25"/>
              <circle cx={dot.cx} cy={dot.cy} r="2.5" fill="#00d4e8"/>
            </g>
          ))}
        </svg>
      </div>

      {/* Province list */}
      <div className="flex-1">
        <h2 className="text-white font-bold text-xl uppercase tracking-wider mb-2">
          Explorá por Zona
        </h2>
        <p className="text-[#8b9ab5] text-sm mb-6">
          Encontrá unidades disponibles en tu región.
        </p>
        <div className="space-y-1">
          {provincias.map(provincia => (
            <Link
              key={provincia}
              href={`/unidades?zona=${encodeURIComponent(provincia)}`}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-[#090d17] text-white hover:text-[#00d4e8] transition-all group"
            >
              <span className="text-sm font-medium">{provincia}</span>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-[#8b9ab5] group-hover:text-[#00d4e8]">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          ))}
        </div>
        <Link
          href="/unidades"
          className="inline-flex items-center gap-1 text-[#00d4e8] text-sm mt-4 hover:text-[#00eeff] transition-colors"
        >
          Ver todas las zonas →
        </Link>
      </div>
    </div>
  )
}
