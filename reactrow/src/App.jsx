import React from 'react'
import {BrowserRouter as Router, Routes, Route, BrowserRouter} from 'react-router-dom'
import './App.css'
import Home from './componentes/home.jsx'
import Nav from './componentes/nav.jsx'
import Productos from './componentes/productos.jsx'
import Carrito from './componentes/carrito.jsx'
import Error from './componentes/error.jsx'


function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route>
          <Route path='/' element={<Nav/>}>
            <Route index element={<Home/>}/>
            <Route path=":categoryId" element={<Productos />} />
            <Route path="carrito" element={<Carrito />} />
            <Route path="*" element={<Error />} />
            </Route>
            </Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
