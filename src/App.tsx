import React from 'react'
import HeroSection from './components/HeroSection'
import QuemSomos from './components/QuemSomos'
import ResultadosComprovados from './components/ResultadosComprovados'
import ImpactoEventosEsporte from './components/ImpactoEventosEsporte'
import ProspereNaMidia from './components/ProspereNaMidia'
import PorQueAncora from './components/PorQueAncora'
import PlanoCarreira from './components/PlanoCarreira'
import EcossistemaIndicacoes from './components/EcossistemaIndicacoes'
import TecnologiaPortal from './components/TecnologiaPortal'
import ProspereTech from './components/ProspereTech'
import ProspereExperiencia from './components/ProspereExperiencia'
import ProspereVida from './components/ProspereVida'
import ChamadaFinal from './components/ChamadaFinal'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <div className="app">
      <Navbar />
      <HeroSection />
      <QuemSomos />
      <ResultadosComprovados />
      <ImpactoEventosEsporte />
      <ProspereNaMidia />
      <PorQueAncora />
      <PlanoCarreira />
      <EcossistemaIndicacoes />
      <ProspereExperiencia />
      <ProspereTech />
      <TecnologiaPortal />
      <ProspereVida />
      <ChamadaFinal />
      <ScrollToTop />
    </div>
  )
}

export default App
