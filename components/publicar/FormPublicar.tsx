'use client'
import { useState } from 'react'
import { marcas, zonas } from '@/data/unidades'

const steps = ['Tipo de unidad', 'Datos del vehículo', 'Precio y financiación', 'Fotos', 'Datos de contacto']

export default function FormPublicar() {
  const [step, setStep] = useState(0)
  const [tipo, setTipo] = useState<'camion' | 'bus' | ''>('')

  return (
    <div className="max-w-2xl mx-auto">
      {/* Stepper */}
      <div className="flex items-center gap-0 mb-10 overflow-x-auto pb-2">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center flex-shrink-0">
            <div
              className={`flex items-center gap-2 cursor-pointer ${i <= step ? 'text-[#00d4e8]' : 'text-[#8b9ab5]'}`}
              onClick={() => setStep(i)}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-colors ${
                i < step ? 'bg-[#00d4e8] border-[#00d4e8] text-[#090d17]' :
                i === step ? 'border-[#00d4e8] text-[#00d4e8]' :
                'border-[#1e2840] text-[#8b9ab5]'
              }`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className="text-xs font-medium whitespace-nowrap hidden sm:block">{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-px w-6 sm:w-8 mx-1 transition-colors ${i < step ? 'bg-[#00d4e8]' : 'bg-[#1e2840]'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 0: Tipo */}
      {step === 0 && (
        <div>
          <h2 className="text-white font-bold text-lg mb-6">¿Qué tipo de unidad querés publicar?</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setTipo('camion')}
              className={`border rounded-xl p-6 flex flex-col items-center gap-3 transition-all ${tipo === 'camion' ? 'border-[#00d4e8] bg-[#00d4e8]/10' : 'border-[#1e2840] bg-[#0f1623] hover:border-[#8b9ab5]/50'}`}
            >
              <span className="text-4xl">🚛</span>
              <span className="text-white font-bold">Camión</span>
            </button>
            <button
              onClick={() => setTipo('bus')}
              className={`border rounded-xl p-6 flex flex-col items-center gap-3 transition-all ${tipo === 'bus' ? 'border-[#00d4e8] bg-[#00d4e8]/10' : 'border-[#1e2840] bg-[#0f1623] hover:border-[#8b9ab5]/50'}`}
            >
              <span className="text-4xl">🚌</span>
              <span className="text-white font-bold">Bus</span>
            </button>
          </div>
          <button
            disabled={!tipo}
            onClick={() => setStep(1)}
            className="w-full bg-[#00d4e8] hover:bg-[#00eeff] disabled:opacity-40 disabled:cursor-not-allowed text-[#090d17] font-bold py-3 rounded-xl transition-colors"
          >
            Continuar →
          </button>
        </div>
      )}

      {/* Step 1: Datos vehículo */}
      {step === 1 && (
        <div>
          <h2 className="text-white font-bold text-lg mb-6">Datos del vehículo</h2>
          <div className="space-y-4 mb-8">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Marca</label>
                <select className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm">
                  <option value="">Seleccionar marca</option>
                  {marcas.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Año</label>
                <select className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm">
                  <option value="">Seleccionar año</option>
                  {Array.from({ length: 20 }, (_, i) => 2024 - i).map(y => <option key={y}>{y}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Modelo</label>
              <input type="text" placeholder="Ej: R450 4x2" className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm placeholder-[#8b9ab5]/60" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Kilometraje</label>
                <input type="number" placeholder="Ej: 250000" className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm placeholder-[#8b9ab5]/60" />
              </div>
              <div>
                <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Zona</label>
                <select className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm">
                  <option value="">Seleccionar zona</option>
                  {zonas.map(z => <option key={z}>{z}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Descripción</label>
              <textarea rows={4} placeholder="Describí el estado y características de la unidad..." className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm placeholder-[#8b9ab5]/60 resize-none" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(0)} className="flex-1 border border-[#1e2840] text-[#8b9ab5] hover:text-white py-3 rounded-xl text-sm transition-colors">
              ← Atrás
            </button>
            <button onClick={() => setStep(2)} className="flex-1 bg-[#00d4e8] hover:bg-[#00eeff] text-[#090d17] font-bold py-3 rounded-xl transition-colors">
              Continuar →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Precio */}
      {step === 2 && (
        <div>
          <h2 className="text-white font-bold text-lg mb-6">Precio y financiación</h2>
          <div className="space-y-4 mb-8">
            <div>
              <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Precio en USD</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9ab5] font-bold">USD</span>
                <input type="number" placeholder="0" className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg pl-14 pr-4 py-3 text-white text-sm placeholder-[#8b9ab5]/60" />
              </div>
            </div>
            <div className="bg-[#0f1623] border border-[#1e2840] rounded-xl p-5">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 rounded border border-[#00d4e8]/50 bg-[#00d4e8]/10 flex items-center justify-center flex-shrink-0">
                  <svg width="12" height="12" fill="none" stroke="#00d4e8" strokeWidth="3" viewBox="0 0 24 24">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <div className="text-white font-medium text-sm">Acepta financiación</div>
                  <div className="text-[#8b9ab5] text-xs">Mostrará el badge &quot;Financiación disponible&quot;</div>
                </div>
              </label>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 border border-[#1e2840] text-[#8b9ab5] hover:text-white py-3 rounded-xl text-sm transition-colors">
              ← Atrás
            </button>
            <button onClick={() => setStep(3)} className="flex-1 bg-[#00d4e8] hover:bg-[#00eeff] text-[#090d17] font-bold py-3 rounded-xl transition-colors">
              Continuar →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Fotos */}
      {step === 3 && (
        <div>
          <h2 className="text-white font-bold text-lg mb-6">Fotos de la unidad</h2>
          <div className="border-2 border-dashed border-[#1e2840] hover:border-[#00d4e8]/40 rounded-xl p-10 flex flex-col items-center gap-3 cursor-pointer transition-colors mb-4">
            <div className="w-14 h-14 rounded-full bg-[#00d4e8]/10 flex items-center justify-center">
              <svg width="24" height="24" fill="none" stroke="#00d4e8" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="text-center">
              <div className="text-white font-medium text-sm">Arrastrá o hacé clic para subir fotos</div>
              <div className="text-[#8b9ab5] text-xs mt-1">JPG, PNG hasta 10MB — máximo 20 fotos</div>
            </div>
            <button className="border border-[#00d4e8]/40 text-[#00d4e8] text-sm px-4 py-2 rounded-lg hover:bg-[#00d4e8]/10 transition-colors">
              Seleccionar archivos
            </button>
          </div>
          <p className="text-[#8b9ab5] text-xs mb-8">
            Las unidades con más fotos reciben un 3x más de consultas.
          </p>
          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="flex-1 border border-[#1e2840] text-[#8b9ab5] hover:text-white py-3 rounded-xl text-sm transition-colors">
              ← Atrás
            </button>
            <button onClick={() => setStep(4)} className="flex-1 bg-[#00d4e8] hover:bg-[#00eeff] text-[#090d17] font-bold py-3 rounded-xl transition-colors">
              Continuar →
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Contacto */}
      {step === 4 && (
        <div>
          <h2 className="text-white font-bold text-lg mb-6">Tus datos de contacto</h2>
          <div className="space-y-4 mb-8">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Nombre</label>
                <input type="text" placeholder="Tu nombre" className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm placeholder-[#8b9ab5]/60" />
              </div>
              <div>
                <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Empresa (opcional)</label>
                <input type="text" placeholder="Nombre empresa" className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm placeholder-[#8b9ab5]/60" />
              </div>
            </div>
            <div>
              <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">WhatsApp</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9ab5] text-sm">+54</span>
                <input type="tel" placeholder="9 11 0000 0000" className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg pl-14 pr-4 py-3 text-white text-sm placeholder-[#8b9ab5]/60" />
              </div>
            </div>
            <div>
              <label className="text-[#8b9ab5] text-xs uppercase tracking-wider mb-2 block">Email</label>
              <input type="email" placeholder="tu@email.com" className="w-full bg-[#0f1623] border border-[#1e2840] rounded-lg px-4 py-3 text-white text-sm placeholder-[#8b9ab5]/60" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(3)} className="flex-1 border border-[#1e2840] text-[#8b9ab5] hover:text-white py-3 rounded-xl text-sm transition-colors">
              ← Atrás
            </button>
            <button
              onClick={() => alert('¡Publicación enviada! (demo)')}
              className="flex-1 bg-[#00d4e8] hover:bg-[#00eeff] text-[#090d17] font-bold py-3 rounded-xl transition-colors"
            >
              Publicar unidad ✓
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
