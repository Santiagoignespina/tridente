const items = [
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="#00d4e8" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Unidades\nVerificadas',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="#00d4e8" strokeWidth="1.5"/>
        <path d="M2 12h20M12 2c-2.76 3.13-4 6.47-4 10s1.24 6.87 4 10M12 2c2.76 3.13 4 6.47 4 10s-1.24 6.87-4 10" stroke="#00d4e8" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Cobertura\nNacional',
    flag: true,
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="#00d4e8" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Contacto\nDirecto',
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="#00d4e8" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Asesoramiento\nProfesional',
  },
]

export default function TrustBar() {
  return (
    <section className="bg-[#0f1623] border-y border-[#1e2840] py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#00d4e8]/10 border border-[#00d4e8]/20 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="flex flex-col items-center gap-0.5">
                {item.label.split('\n').map((line, j) => (
                  <span key={j} className="text-white font-bold text-sm uppercase tracking-wider block">
                    {line}
                  </span>
                ))}
                {item.flag && <span className="text-lg mt-1">🇦🇷</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
