import { useContext, useEffect, useState } from "react";
import { assets, roomsDummyData } from "../assets/assets";
import { Appcontext } from "../appcontext";
import axios from 'axios'
import Toggle from "./toggle";


function Listrooms() {
   
    let {url,getToken,myrooms,getmyrooms}=useContext(Appcontext)
    useEffect(()=>{
        getmyrooms()
    },[])
    
    async function toggle(roomid) {
        console.log(roomid);
        
        let token=await getToken()
        let {data}=await axios.post(url+'/room/setavailability',{roomid},{headers:{Authorization:`Bearer ${token}`}})
        console.log(data.message);
        getmyrooms()
        
    }

    return ( 
        <div className="sm:p-10">
            <h1 className="text-4xl font-medium my-2">Room Listings</h1>
           <p className="text-gray-500 max-sm:text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad aut qui debitis libero doloremque odit. Dignissimos sequi atque, natus tempora magni harum assumenda illum, explicabo voluptatem unde laudantium dolores maxime.</p>
           
           <div className="my-10 p-10 font-medium">
            <p className="text-gray-600">All Rooms</p>
            <table className="w-full ">
                <thead>
                    <tr className="bg-gray-200 ">
                        <td className="p-2 border-y border-gray-300">Name</td>
                        <td className="p-2 border-y  border-gray-300">Facility</td>
                        <td className="p-2 border-y border-gray-300">Price</td>
                        <td className="p-2 border-y text-center border-gray-300">Actions</td>
                    </tr>
                </thead>
                <tbody className="">
                    {
                        myrooms.map((ele,idx)=>{
                            return(
                                <tr key={idx}>
                                    <td className="text-gray-500 p-1.5 border-b border-gray-200"> {ele.roomtype} </td>
                                    <td className="text-gray-500 p-1.5 max-sm:text-xs border-b border-gray-200"> {ele.amenities.join(' , ')} </td>
                                    <td className="text-gray-500 p-1.5 border-b border-gray-200"> $ {ele.price} </td>
                                    <td className="p-1.5 border-b border-gray-200"> 
                                        <Toggle action={()=>toggle(ele._id)}   check={ele.isavailable}   /> </td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
           </div>
        </div>
     );
}

export default Listrooms;