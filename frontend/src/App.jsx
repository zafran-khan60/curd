import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './pages/Navbar'
import Menu from './components/Menu'
import Events from './components/Events'
import ShadeHall from './components/ShadeHall'
import Contact from './components/Contact'
import About from './components/About'
import Home from './pages/Home';



const App = () => {
  return (
    <>

      <BrowserRouter>
        <Routes>

          <Route path='/' element={<Home />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/events' element={<Events />} />
          <Route path='/shade-hall' element={<ShadeHall />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
