import { assets } from "../assets/assets";

function Offcard({desc,price,title,exp,img}) {
    return ( 
        <div className={`flex  gap-2 eff rounded-2xl p-4 bg-cover flex-col bg-[url('/src/assets/exclusiveOfferCardImg1.png')]`}  >
            <div className="bg-white rounded-3xl p-1 w-fit text-xs">{price}% off</div>
            <div>
                <h2 className="text-white">{title}</h2>
                <p className="text-xs text-white">{desc}</p>
            </div>
            <div className="text-xs text-gray-400"> {exp} </div>
            <div className="text-white text-center flex gap-2 items-center justify-center cursor-pointer text-sm hover:scale-105">View Offers <img className="invert" src={assets.arrowIcon} alt="" /> </div>
        </div>
     );
}

export default Offcard;