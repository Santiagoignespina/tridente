export default function FinanciacionSection() {
  return (
    <div id="financiacion" className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-8 flex flex-col md:flex-row items-center gap-8">
      {/* Text */}
      <div className="flex-1">
        <h2 className="text-white font-bold text-xl uppercase tracking-wider mb-2">
          Financiación Disponible
        </h2>
        <p className="text-[#8b9ab5] text-sm mb-6">
          Opciones flexibles para que accedas a tu próxima unidad.
        </p>
        <div className="space-y-3 mb-6">
          {['Opciones flexibles', 'Acuerdos personalizados', 'Evaluación rápida'].map(item => (
            <div key={item} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#00d4e8]/20 border border-[#00d4e8]/50 flex items-center justify-center flex-shrink-0">
                <svg width="10" height="10" fill="none" stroke="#00d4e8" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-white text-sm">{item}</span>
            </div>
          ))}
        </div>
        <button className="flex items-center gap-2 border border-[#00d4e8]/40 hover:bg-[#00d4e8]/10 text-[#00d4e8] font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2" strokeLinecap="round"/>
          </svg>
          Consultar financiación
        </button>
      </div>

      {/* Coin illustration */}
      <div className="flex-shrink-0 flex items-center justify-center w-40 h-40">
        <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Glow */}
          <circle cx="80" cy="80" r="70" fill="#00d4e8" opacity="0.04"/>
          <circle cx="80" cy="80" r="55" fill="#00d4e8" opacity="0.06"/>
          {/* Coin */}
          <circle cx="80" cy="80" r="45" stroke="#00d4e8" strokeWidth="2" opacity="0.5"/>
          <circle cx="80" cy="80" r="38" stroke="#00d4e8" strokeWidth="1" opacity="0.3"/>
          <text x="80" y="88" textAnchor="middle" fill="#00d4e8" fontSize="36" fontWeight="bold" opacity="0.9">$</text>
          {/* Hand outline below */}
          <path d="M40 130 Q55 115 70 120 L80 118 L90 120 Q105 115 120 130" stroke="#00d4e8" strokeWidth="1.5" opacity="0.4" fill="none" strokeLinecap="round"/>
          <path d="M50 130 Q50 145 80 148 Q110 145 110 130" stroke="#00d4e8" strokeWidth="1.5" opacity="0.4" fill="none"/>
        </svg>
      </div>
    </div>
  )
}
