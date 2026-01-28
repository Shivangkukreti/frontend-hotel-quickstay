import { useEffect } from "react";
import { assets, userBookingsDummyData } from "../assets/assets";
import { useContext } from "react";
import { Appcontext } from "../appcontext";

function Booking() {
    let {mybookings,getmybookings}=useContext(Appcontext)
useEffect(()=>{
    getmybookings()
},[])

    return ( 
        <div>
            <div className="sm:col-span-3 col-span-4 mt-30 mx-10">
        <h2 className="font-bold text-4xl ">My Bookings</h2>
        <p>
          Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks
        </p>
      </div>

        <table className="w-full mt-10">
            <thead >
                <tr className="border-b border-gray-300 ">
                    <td className="p-2 font-medium text-lg  text-center">Hotels</td>
                    <td className="p-2 font-medium text-lg ">Date/Time</td>
                    <td className="p-2 font-medium text-lg ">Payment</td>
                </tr>
            </thead>
            <tbody>
                {
                    mybookings.map((ele,idx)=>{
                        return(
                            <tr className="border-b border-gray-200">
                                <td key={idx} className="p-2 ">
                                    <div className="flex justify-center max-md:flex-col">
                                        <div className="">
                                            <img className="w-40 rounded-xl" src={ele.room.images[0]} alt="" />
                                        </div>
                                        
                                        <div className="p-2">
                                           <p> {ele.hotel.name}</p>
                                           <p className="flex gap-1 items-center text-gray-600"><img src={assets.guestsIcon} alt="" />Guests : {ele.guests} </p>
                                            <p className="flex gap-1 items-center text-gray-600">Total : $ {ele.price} </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-3">
                                    <div>
                                        <div>
                                            <span className="font-medium">Check-in: </span>
                                            <span>{ new Date(ele.inn).toLocaleDateString()} </span>
                                        </div>
                                         <div>
                                            <span className="font-medium">Check-out: </span>
                                            <span>{ new Date(ele.out).toLocaleDateString()} </span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                     {
                                        ele.ispaid?
                                        <div className="text-green-700 p-2 cursor-pointer bg-green-300 rounded-xl w-fit">Paid</div>:
                                        <div className="text-red-700 p-2 cursor-pointer bg-red-300 rounded-xl w-fit">Unpaid</div>
                                     }
                                </td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>







        </div>
     );
}

export default Booking;