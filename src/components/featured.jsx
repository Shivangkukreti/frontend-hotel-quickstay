import { assets } from "../assets/assets";
import Card from "./card";

function Featured() {
    return ( 
        <div className="md:p-20 p-10 space-y-2 ">
            <div className="text-center text-3xl font-bold ">Featured Hotels</div>
            <div className="text-xs md:text-sm text-gray-400 text-center ">Discover our handpicked selections of exceptional properties around the world,offering unparalled luxury and unforgettable experiences</div>
            <div className="grid lg:grid-cols-4 grid-cols-2  md:grid-cols-3 gap-2  mt-5">
         <Card id={assets.id} tag={'Best Seller'} image={assets.roomImg1}></Card>
         <Card id={assets.id} image={assets.roomImg2}></Card>
         <Card id={assets.id} tag={"New"} image={assets.roomImg3}></Card>
         <Card id={assets.id} image={assets.roomImg4}></Card>
            </div>
            <button className="mx-auto mt-15 border border-gray-200 block shadow rounded px-3 py-1">View All Hotels</button>
        </div>
     );
}

export default Featured;