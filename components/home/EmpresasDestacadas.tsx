const empresas = [
  { nombre: 'PLUSMAR', color: '#e53e3e', bg: '#1a0a0a' },
  { nombre: 'ISERIN', color: '#ffffff', bg: '#0a0a1a' },
  { nombre: 'NOGAL DEL CUYO', color: '#d4a017', bg: '#0a0a0a' },
  { nombre: 'BON SUR', color: '#22c55e', bg: '#0a150a' },
]

export default function EmpresasDestacadas() {
  return (
    <section id="empresas" className="py-16 bg-[#090d17] border-t border-[#1e2840]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-white font-bold text-lg tracking-widest uppercase mb-10">
          Empresas Destacadas
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {empresas.map(empresa => (
            <div
              key={empresa.nombre}
              className="card-hover border border-[#1e2840] rounded-xl px-8 py-5 cursor-pointer"
              style={{ backgroundColor: empresa.bg }}
            >
              <span
                className="font-extrabold text-lg tracking-wider"
                style={{ color: empresa.color }}
              >
                {empresa.nombre}
              </span>
            </div>
          ))}
          <button className="flex items-center gap-2 border border-[#1e2840] bg-[#0f1623] hover:border-[#00d4e8]/40 text-[#8b9ab5] hover:text-white rounded-xl px-6 py-5 text-sm transition-all card-hover">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
            Ver todas
          </button>
        </div>
      </div>
    </section>
  )
}
