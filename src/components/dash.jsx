import { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { Appcontext } from "../appcontext";
import axios from "axios";

function Dash() {
  let {url,getToken}=useContext(Appcontext)
  let[total,settotal]=useState(0)
  async function getdashdata(params) {
    let token=await getToken()
    let {data}=await axios.get(url+'/booking/hotelbookings',{headers:{Authorization:`Bearer ${token}`}})
    console.log(data);
    
    if(data.success){
      console.log(data);
      
      settotal(data.totalbookings)
    }
  }
  useEffect(()=>{
    getdashdata()
  },[])
    return ( 
        <div className="p-10">
           <h1 className="text-4xl font-medium my-2">Dashboard</h1>
           <p className="text-gray-500 max-sm:text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad aut qui debitis libero doloremque odit. Dignissimos sequi atque, natus tempora magni harum assumenda illum, explicabo voluptatem unde laudantium dolores maxime.</p>
           <div className="flex flex-wrap gap-3 m-5">

          <div className="bg-gray-100 flex flex-wrap gap-2 p-5 rounded shadow ">
        <img src={assets.totalBookingIcon} alt="" />
        <div className="">
            <div className=" text-blue-600 font-medium max-sm:text-lg text-xl">Total Bookings</div>
            <div className="text-gray-800">{total}</div>
        </div>
          </div>
          <div className="bg-gray-100 flex flex-wrap gap-2 p-5 rounded shadow ">
        <img src={assets.totalRevenueIcon} alt="" />
        <div className="">
            <div className=" text-blue-600 font-medium max-sm:text-lg text-xl">Total Revenue</div>
            <div className="text-gray-800">$897</div>
        </div>
          </div>
           </div>
        </div>
     );
}

export default Dash;