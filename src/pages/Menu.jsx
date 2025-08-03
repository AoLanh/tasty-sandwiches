import noodlesPic from "../images/noodles.avif"
import TastyHomePagePic from '../images/tasty-home-pic.png'

function Menu() {
    return (
        <div className="bg-custom-brown w-screen py-8">
            <section className="bg-beige mx-8 rounded-xl">

                <section className="font-poppins flex flex-col justify-center items-center ">
                    <h1 className="text-4xl font-erode text-center pt-8 border-black border-b-4 w-3/4 ">SANDWICHES</h1>
                    {/* ROW 1 */}
                    <div className="grid grid-cols-2 gap-x-16 mb-16 mt-16">
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                    </div>
                    {/* ROW 2 */}
                    <div className="grid grid-cols-2 gap-x-16 mb-16">
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                    </div>
                    {/* ROW 3 */}
                    <div className="grid grid-cols-2 gap-x-16 mb-16">
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                    </div>
                    
                </section>

                <section className="font-poppins flex flex-col justify-center items-center ">
                    <h1 className="text-4xl font-erode text-center pt-8 border-black border-b-4 w-3/4 ">SANDWICHES</h1>
                    {/* ROW 1 */}
                    <div className="grid grid-cols-2 gap-x-16 mb-16 mt-16">
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                    </div>
                    {/* ROW 2 */}
                    <div className="grid grid-cols-2 gap-x-16 mb-16">
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                    </div>
                    {/* ROW 3 */}
                    <div className="grid grid-cols-2 gap-x-16 mb-16">
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                        <div>
                            <h5 className="font-bold text-lg">Pork Sandwich</h5>
                            <p>Fresh Banh Mi bread with grilled pork</p>
                            <img src={TastyHomePagePic} className="h-auto w-[600px]"/>
                        </div>
                    </div>
                    
                </section>

            </section>
        </div>
    )
}

export default Menu