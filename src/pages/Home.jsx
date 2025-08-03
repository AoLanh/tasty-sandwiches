import darkTastySandwichLogo from '../images/tasty-logo-dark.png'
import TastyHomePagePic from '../images/tasty-home-pic.png'
import outsideStoreView from '../images/outside-tasty-store.jpg'
import tastySandwichLogo from "../images/official-tasty-logo.png"

// REACT IMPORTS
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'



function Home() {
    return (
        <>
            <div className="relative">
                <img src={TastyHomePagePic} className="w-full h-screen object-cover border-custom-brown border-2" />
                <div className="absolute inset-0 bg-yellow-600 mix-blend-multiply opacity-20"></div>

                {/* Add this for the centered logo */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                    src={darkTastySandwichLogo} 
                    className="w-auto h-96" 
                    alt="Tasty Sandwiches Logo"
                    style={{
                        filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.2)) invert(100%) sepia(10%) saturate(300%) hue-rotate(10deg) brightness(90%) contrast(85%)',
                        opacity: 0.70
                    }}
                                    />
                </div>
            </div>


            <section className="flex flex-col gap-y-4 mx-auto font-poppins text-center w-1/2 py-24">
                <h1 className="font-bold text-3xl">Modern Vietnamese eatery in the heart of Orange County.</h1>
                <p>
                    Tasty Sandwiches redefines the essence of Vietnamese dining, blending the rich, dynamic flavors of Vietnam with
                    a distinctly modern flair. Our culinary approach is innovative, moving beyond traditional boundaries 
                    to present a contemporary Vietnamese experience. Tasty Sandwiches is the destination for those seeking to explore 
                    what's current and what's to come in Vietnamese cuisine.
                </p>
                <Link to="/menu"> 
                
                    <button className="mx-auto px-4 py-2 bg-red-500 hover:bg-red-400 w-1/4 font-semibold hover:scale-105 duration-300">VIEW OUR MENU</button>
                </Link>
            </section>

            <section className="h-full w-full border-2 border-gray-300 grid grid-cols-2 gap-x-16 justify-center items-center font-poppins bg-gray-200 py-24 text-center">
                <img src={outsideStoreView} className="justify-self-center w-auto h-96 rounded-3xl" />
                <div className="flex flex-col justify-center items-center h-96">
                    <img className="w-96 h-auto" src={tastySandwichLogo} />
                    <p className="text-xl mb-2">(714) 576-7686</p>
                    <p className="mb-2 text-xl font-medium">9374 Westminster Blvd Westminster, CA 92683</p>
                    <h1 className="font-sans text-3xl mt-8 mb-2">OPENING HOURS</h1>
                    <p className="text-xl font-medium">Monday-Sunday 9 AM - 7 PM</p>
                </div>
            </section>

            <footer className="text-center font-poppins font-medium font-xl py-8 w-full border-t ">
                © 2025 Tasty Sandwiches. All rights reserved.
            </footer>
        </>
    )
}

export default Home