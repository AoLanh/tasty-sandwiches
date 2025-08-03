// REACT IMPORTS
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'


// FILE IMPORTS
import tastySandwichLogo from "./images/official-tasty-logo.png"
import YelpLogo from './components/YelpLogo.jsx'
import outsideStoreView from './images/outside-tasty-store.jpg'
import TastyHomePagePic from './images/tasty-home-pic.png'


// PAGE IMPORTS
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'


const App = () => {
  return (
    <Router>
      <header className="bg-custom-yellow w-full h-24 ">

        <nav className="grid grid-cols-3 h-full w-full items-center px-4">
          <Link to="/" className="justify-self-start">
            <img src={tastySandwichLogo} className="w-auto h-16" />
          </Link>
          <div className="justify-self-center flex items-center gap-x-8 text-xl font-semibold">
            <Link to="/menu" className="hover:scale-105 duration-300">MENU</Link>
            <a href="https://www.yelp.com/biz/tasty-sandwiches-westminster" alt="Link to Yelp" target="_blank">
              <button className="bg-red-500 px-4 py-2 rounded text-white hover:bg-red-600 hover:scale-105 duration-300">ORDER NOW</button>
            </a>
            <Link to="/about" className="hover:scale-105 duration-300">ABOUT</Link>
          </div>
          <div className="justify-self-end">
            <a href="https://www.yelp.com/biz/tasty-sandwiches-westminster" alt="Link to Yelp" target="_blank">
              <YelpLogo className="h-20 w-20 hover:scale-105 duration-300 "/>
            </a>
          </div>
        </nav>

      </header>

      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />

        </Routes>
      </main>
      
    </Router>
  )
}

export default App
