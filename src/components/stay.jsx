import { assets } from "../assets/assets";

function Stay() {
    return ( 
        <div className="container p-10 flex mt-10 mb-35 gap-3 text-white text-center flex-col w-[80%] rounded-2xl  shadow mx-auto bg-blue-950 ">
            <h1 className="text-3xl font-bold">Stay Inspired</h1>
            <p>Join our newsletter and be the first to discover new destinations , exclusive  offers , and travel inspiration .</p>
            <div className="flex gap-2 items-center justify-center">
                <input className="bg-gray-800 border-white border rounded p-1 outline-none" placeholder="Enter your email" type="text" name="" id="" />
                <button className="bg-black rounded shadow p-2 flex  items-center gap-2">Subscribe <img className="invert" src={assets.arrowIcon} alt="" /></button>
            </div>
            <p className="text-gray-400">By Suscribing to our newsletter you agree to provide info and agree to our Private Policy</p>

        </div>
     );
}

export default Stay;