'use client'
import { useState } from 'react'
import Link from 'next/link'
import { unidades } from '@/data/unidades'

const destacadas = unidades.slice(0, 8)
const VISIBLE = 4

export default function UnidadesDestacadas() {
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(destacadas.length / VISIBLE)
  const current = destacadas.slice(page * VISIBLE, page * VISIBLE + VISIBLE)

  return (
    <section className="py-16 bg-[#090d17]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-white font-bold text-xl uppercase tracking-wider">
            Unidades Destacadas
          </h2>
          <Link href="/unidades" className="text-[#00d4e8] text-sm hover:text-[#00eeff] flex items-center gap-1 transition-colors">
            Ver todas las unidades →
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {current.map(u => (
            <div key={u.id} className="card-hover border border-[#1e2840] bg-[#0f1623] rounded-xl overflow-hidden">
              {/* Image */}
              <div className="relative h-44">
                <img
                  src={u.imagen}
                  alt={`${u.marca} ${u.modelo}`}
                  className="w-full h-full object-cover"
                />
                {/* Company badge */}
                <div className="absolute top-2 left-2 bg-[#090d17]/90 border border-[#1e2840] rounded px-2 py-0.5">
                  <span className="text-white text-xs font-bold">{u.empresa.toUpperCase()}</span>
                </div>
                {u.financiacion && (
                  <div className="absolute bottom-2 left-2 bg-[#00d4e8] text-[#090d17] text-[10px] font-bold px-2 py-0.5 rounded">
                    Financiación disponible
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="text-[#00d4e8] text-xs font-semibold mb-0.5">{u.anio}</div>
                <h3 className="text-white font-bold text-sm mb-1">{u.marca} {u.modelo}</h3>
                <div className="text-white font-extrabold text-lg mb-3">
                  USD {u.precio.toLocaleString('es-AR')}
                </div>
                <div className="flex items-center gap-1 text-[#8b9ab5] text-xs mb-3">
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {u.zona}
                </div>
                <a
                  href={`https://wa.me/5491100000000?text=Hola! Me interesa ${u.marca} ${u.modelo} ${u.anio}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#00d4e8]/10 border border-[#00d4e8]/30 hover:bg-[#00d4e8]/20 text-[#00d4e8] text-sm font-semibold py-2 rounded-lg transition-colors"
                >
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Consultar
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            className="p-2 rounded-full border border-[#1e2840] hover:border-[#00d4e8]/50 text-[#8b9ab5] hover:text-white transition-all"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === page ? 'bg-[#00d4e8] w-6' : 'bg-[#1e2840] hover:bg-[#8b9ab5]'}`}
            />
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            className="p-2 rounded-full border border-[#1e2840] hover:border-[#00d4e8]/50 text-[#8b9ab5] hover:text-white transition-all"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
