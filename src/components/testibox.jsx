import { testimonials } from "../assets/assets";
import Testi from "./testi";

function Testibox() {
    return ( 
         <div className="md:p-20  space-y-2 ">
            <div className=" text-3xl font-bold text-center">What Our Guests Says</div>
            <div className="text-xs md:text-sm text-gray-400 text-center">Discover our handpicked selections of exceptional properties around the world,offering unparalled luxury and unforgettable experiences</div>
            <div className="overflow-hidden shadow rounded-4xl">
                <div className="flex w-[200%]  marquee  gap-2  my-15">
                {
                    testimonials.map((ele,idx)=>{
                        return(
                            <Testi key={idx} name={ele.name} rev={ele.review} add={ele.address} img={ele.image} rating={ele.rating}  ></Testi>
                        )
                    })
                }
                

            </div> 
            </div>
           
        
        </div>
     );
}

export default Testibox;