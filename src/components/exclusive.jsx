import { assets, exclusiveOffers } from "../assets/assets";
import Card from "./card";
import Offcard from "./offercard";

function Exclusive() {
    return ( 
        <div className="md:p-20 p-10 space-y-2 ">
            <div className=" text-3xl font-bold ">Exclusive offers</div>
            <div className="text-xs md:text-sm text-gray-400 ">Discover our handpicked selections of exceptional properties around the world,offering unparalled luxury and unforgettable experiences</div>
            <div className="grid lg:grid-cols-3 grid-cols-1  md:grid-cols-2 gap-2  mt-5">
                {
                    exclusiveOffers.map((ele,idx)=>{
                        return(
                             <Offcard key={idx} desc={ele.description} img={ele.image} price={ele.priceOff} title={ele.title} exp={ele.expiryDate} ></Offcard>
                        )
                    })
                }
            </div>
            <button className="mx-auto mt-15 border border-gray-200 block shadow rounded px-3 py-1">View All Offers</button>
        </div>
     );
}

export default Exclusive;