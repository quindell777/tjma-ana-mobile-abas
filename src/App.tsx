import { BrowserRouter, Routes } from 'react-router-dom'
import { routesM1 } from '@/mobile/m1-abas/routes'

/** Sistema ANA — versão mobile "Abas". O login é a página inicial. */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>{routesM1}</Routes>
    </BrowserRouter>
  )
}
