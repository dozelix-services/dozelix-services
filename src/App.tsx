import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { BaseLayout } from '@/components/layout/BaseLayout'
import { Home } from '@/pages/Home'
import { Servicios } from '@/pages/Servicios'
import { CasosEstudio } from '@/pages/CasosEstudio'
import { SobreMi } from '@/pages/SobreMi'
import { Contacto } from '@/pages/Contacto'
import { Portafolio } from '@/pages/Portafolio'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/casos" element={<CasosEstudio />} />
          <Route path="/sobre-mi" element={<SobreMi />} />
          <Route path="/portafolio" element={<Portafolio />} />
          <Route path="/contacto" element={<Contacto />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
