import Link from 'next/link'

export default function SobreTridenteAndCTA() {
  return (
    <section className="py-16 bg-[#090d17]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Sobre Tridente */}
          <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-8">
            <h2 className="text-white font-bold text-xl uppercase tracking-wider mb-4">
              Sobre Tridente
            </h2>
            <p className="text-[#8b9ab5] text-sm leading-relaxed mb-3">
              Somos una plataforma especializada en la comercialización de camiones y buses en Argentina.
            </p>
            <p className="text-[#8b9ab5] text-sm leading-relaxed mb-3">
              Conectamos vendedores con compradores reales de forma directa y segura.
            </p>
            <p className="text-[#8b9ab5] text-sm leading-relaxed mb-6">
              No compramos unidades: facilitamos su venta.
            </p>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-[#00d4e8] text-sm hover:text-[#00eeff] transition-colors"
            >
              Ver más sobre nosotros →
            </Link>
          </div>

          {/* CTA */}
          <div
            className="relative rounded-xl overflow-hidden p-8 flex flex-col justify-end min-h-[280px]"
          >
            {/* Background */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090d17] via-[#090d17]/70 to-[#090d17]/30" />

            <div className="relative">
              <h2 className="text-white font-extrabold text-2xl leading-tight mb-2">
                COMPRÁ O VENDÉ<br />
                TU UNIDAD CON TRIDENTE
              </h2>
              <p className="text-[#8b9ab5] text-sm mb-6">
                Accedé a unidades o publicá la tuya fácilmente.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/unidades"
                  className="flex items-center gap-2 bg-[#00d4e8] hover:bg-[#00eeff] text-[#090d17] font-bold text-sm px-5 py-2.5 rounded-lg transition-colors"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="9" y="11" width="14" height="10" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Ver unidades
                </Link>
                <Link
                  href="/publicar"
                  className="flex items-center gap-2 border border-white/30 hover:border-white/60 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8" strokeLinecap="round"/>
                  </svg>
                  Publicar unidad
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
