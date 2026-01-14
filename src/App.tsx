import React from 'react'
import HeroSection from './components/HeroSection'
import QuemSomos from './components/QuemSomos'
import ResultadosComprovados from './components/ResultadosComprovados'
import ImpactoEventosEsporte from './components/ImpactoEventosEsporte'
import ProspereNaMidia from './components/ProspereNaMidia'
import PlanoCarreira from './components/PlanoCarreira'
import EcossistemaIndicacoes from './components/EcossistemaIndicacoes'
import TecnologiaPortal from './components/TecnologiaPortal'
import ProspereVida from './components/ProspereVida'
import ChamadaFinal from './components/ChamadaFinal'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="app">
      <Navbar />
      <HeroSection />
      <QuemSomos />
      <ResultadosComprovados />
      <ImpactoEventosEsporte />
      <ProspereNaMidia />
      <PlanoCarreira />
      <EcossistemaIndicacoes />
      <TecnologiaPortal />
      <ProspereVida />
      <ChamadaFinal />
    </div>
  )
}

export default App
