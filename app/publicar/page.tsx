import FormPublicar from '@/components/publicar/FormPublicar'

export default function PublicarPage() {
  return (
    <div className="min-h-screen bg-[#090d17] pt-16">
      {/* Header */}
      <div className="border-b border-[#1e2840] bg-[#0f1623]">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-white font-extrabold text-2xl uppercase tracking-wider mb-1">
            Publicar Unidad
          </h1>
          <p className="text-[#8b9ab5] text-sm">
            Completá el formulario y conectate con compradores reales en todo el país.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <FormPublicar />
          </div>

          {/* Info sidebar */}
          <div className="space-y-4">
            <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-6">
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                ¿Por qué publicar en Tridente?
              </h3>
              <div className="space-y-3">
                {[
                  { icon: '👥', text: 'Miles de compradores activos buscando camiones y buses' },
                  { icon: '📍', text: 'Cobertura en todo el territorio nacional' },
                  { icon: '⚡', text: 'Tu unidad online en menos de 24hs' },
                  { icon: '💬', text: 'Contacto directo sin intermediarios' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-lg flex-shrink-0">{item.icon}</span>
                    <span className="text-[#8b9ab5] text-sm leading-relaxed">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#00d4e8]/5 border border-[#00d4e8]/20 rounded-xl p-6">
              <div className="text-[#00d4e8] font-bold text-sm uppercase tracking-wider mb-2">
                🎉 Publicación gratuita
              </div>
              <p className="text-[#8b9ab5] text-sm">
                Durante el lanzamiento, publicar tu unidad no tiene costo. ¡Aprovechá!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
