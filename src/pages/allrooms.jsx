import { useContext, useEffect, useState } from "react";
import { assets} from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { Appcontext } from "../appcontext";


function Allrooms() {
  let {allrooms}=useContext(Appcontext)
    let [filtered,setfiltered]=useState([])
    let navi=useNavigate()

    function Bedfilter(e,name) {
      if (e.target.checked) {
        let x=allrooms.filter(ele=>ele.roomtype==name)
        setfiltered(x)
      }else{
        setfiltered(allrooms)
      }
     
    }

   function sortf(e,name) {
    if (e.target.checked) {
      let sortedData = [...filtered]; // make a shallow copy

  if (name === "Highest first") {
    sortedData.sort((a, b) => b.price - a.price); // descending
  }

  if (name === "Lowest first") {
    sortedData.sort((a, b) => a.price - b.price); // ascending
  }

  setfiltered(sortedData);
    }else{
      setfiltered(allrooms)}
  
}


function under(e,name) {
  if (e.target.checked) {
    let x=filtered.filter((e)=>e.price<name-0)
    setfiltered(x)
  } else {
    setfiltered(allrooms)
  }
}



useEffect(() => {
  setfiltered(allrooms);
}, [allrooms]);


// --------
// ---------------------------------------------------------------------------------------------
  return (
    <>
      <div className="sm:col-span-3 col-span-4 mt-30 mx-10">
        <h2 className="font-bold text-4xl ">Hotel Rooms</h2>
        <p>
          take advantage of our limited timeoffers and special pacakages to
          enhance your stay and create memories .
        </p>
       
      </div>
    <div className="mt-10 grid grid-cols-4 max-sm:grid-cols-3 p-10 ">
         
      <div className="col-span-1 max-sm:flex justify-between max-sm:flex-wrap max-sm:col-span-3 sm:mr-10 shadow border p-2 border-gray-300 rounded-xl h-fit">
        <h2 className="text-lg font-medium px-5 w-full py-2 border-b border-gray-300">FILTERS</h2>
        <div className="max-sm:p-2 p-1 my-2">
                  <h3 className="font-medium text-center">Popular filters</h3>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=> Bedfilter(e,e.target.name)} type="checkbox" name="Single Bed" />Single Bed
        </label>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=> Bedfilter(e,e.target.name)} type="checkbox" name="Double Bed" />Double Bed
        </label>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=> Bedfilter(e,e.target.name)} type="checkbox" name="Family Suite" />Family Suite
        </label>
        </div>
    <div className="max-sm:p-2 p-1 my-2">
      <h3 className="font-medium text-center">Price</h3>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=>under(e,e.target.name)} type="checkbox" name="200" />Under $200
        </label>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=>under(e,e.target.name)} type="checkbox" name="300" />Under $300
        </label>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=>under(e,e.target.name)} type="checkbox" name="400" />Under $400
        </label>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=>under(e.target.name)} type="checkbox" name="500" />Under $500
        </label>
    </div>
         <div className="max-sm:p-2 p-1 my-2">
          <h3 className="font-medium text-center">Sory By</h3>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=>sortf(e,e.target.name)} type="checkbox" name="Lowest first" />Lowest first
        </label>
        <label className="max-md:text-sm max-sm:text-xs flex items-center gap-2 m-2" >
          <input onChange={(e)=>sortf(e,e.target.name)} type="checkbox" name="Highest first" />Highest first
        </label>
         </div>
         

</div>
 {/* --------------------------------------------------------------------------------------------------------------------------        */}
      
<div className="col-span-3">
 { filtered.map((ele, idx) => {
        return (
          <div key={idx} className="flex max-sm:flex-col col-span-3 border-b-2 border-gray-200">
            <div onClick={()=>navi(`/rooms/${ele._id}`)} className="w-[50%] max-sm:w-[80%] shrink-0 py-7.5 max-sm:p-3 ">
              <img  className="rounded-2xl cursor-pointer hover:scale-105 duration-300 shadow" src={ele.images[0]} alt="" />   
            </div>
            <div className="flex  flex-col gap-3 p-7.5 max-sm:p-3">
            <h3 className="text-sm text-gray-500">  {ele.hotel.city} </h3>
            <h2 className="font-medium max-sm:text-xl text-2xl">{ele.hotel.name}</h2>
            <div className="flex items-center gap-4">
               <div className="flex">
                {Array(5).fill(0).map( (_, i) => (
                          <img key={i} src={assets.starIconFilled} alt="star" className="w-4 h-4" />
                        ))}
            </div> 
            <p className="font-medium max-sm:text-xs">200+ reviews</p>
            </div>
            <div className="flex gap-2 text-gray-500 text-sm">
                <img src={assets.locationIcon} alt="" />
                <p> {ele.hotel.address} , {ele.hotel.city} </p>
            </div>
            <div className="flex gap-2 font-bold items-center"> <img src={assets.homeIcon} alt="" /> {ele.roomtype} </div>
            <div className="flex gap-2">
                        {
                            ele.amenities.map((ele,idx)=>{
                                return(
                                    <div key={idx} className="bg-gray-200 rounded-xl py-1 px-3 text-sm max-sm:text-xs"> {ele} </div>
                                )
                            })
                        }
            </div>
            <h2 className="text-xl font-medium">${ele.price}/Night </h2>
            
            </div>
           
          </div>
        );
      })}
         </div>
     
    
    </div>
    </>
   
  );
}

export default Allrooms;
