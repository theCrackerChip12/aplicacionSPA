import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Inicio from "./Pagina1.jsx";
import Componentes from "./Pagina2.jsx";
import Navegador from './componentes/Navegador.jsx';
import Celulares from './Celulares.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Navegador/>
      <Routes>
        <Route path='/' element={<Inicio/>}></Route>
        <Route path='/inicio' element={<Inicio/>}></Route>
        <Route path='/componentes' element={<Componentes/>}></Route>
        <Route path='/celulares' element={<Celulares/>}></Route>
        <Route path='*' element={<h1>No encontrada</h1>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
