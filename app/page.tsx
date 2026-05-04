import Hero from '@/components/home/Hero'
import EmpresasDestacadas from '@/components/home/EmpresasDestacadas'
import UnidadesDestacadas from '@/components/home/UnidadesDestacadas'
import ExplorarZona from '@/components/home/ExplorarZona'
import FinanciacionSection from '@/components/home/FinanciacionSection'
import TrustBar from '@/components/home/TrustBar'
import SobreTridenteAndCTA from '@/components/home/SobreTridenteAndCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <EmpresasDestacadas />
      <UnidadesDestacadas />
      <section className="py-16 bg-[#090d17]">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          <ExplorarZona />
          <FinanciacionSection />
        </div>
      </section>
      <TrustBar />
      <SobreTridenteAndCTA />
    </>
  )
}
