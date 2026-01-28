import { useContext, useEffect, useState } from "react";
import { Form, useParams } from "react-router-dom";
import {
  assets,
} from "../assets/assets";
import axios from "axios";
import { Appcontext } from "../appcontext";

function Room() {
  let {allrooms,getToken,url}=useContext(Appcontext)
  let [roomdata, setroomdata] = useState(null);
  let [images, setimages] = useState([]);
  let { id } = useParams();


 const [formdata, setform] = useState({inn:"",out:"",guests:1});
 
 function handleall(event) {
   const { name, value } = event.target;
   setform(prev => ({
     ...prev,
     [name]: value
   }));
 }
 
 async function handlesubmit(event) {
   event.preventDefault();
   setform({inn:"",out:"",guests:1});  
 let token=await getToken()
    let {data}=await axios.post(url+'/booking/bookroom',{inn:formdata.inn, out:formdata.out, guests:formdata.guests, room:id},{headers:{Authorization:`Bearer ${token}`}})
    if (data.success) {
      alert(data.message)
    } else {
      alert(data.message)
    }

 }



  useEffect(() => {
    setroomdata(allrooms.find((item) => item._id === id));
  }, [id]);

  useEffect(() => {
    if (roomdata && roomdata.images) {
      setimages(roomdata.images);
    }
  }, [roomdata]);


  return roomdata ? (
    <div className=" mx-10 bg-green my-30">
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline gap-2">
          <h2 className="text-3xl font-bold"> {roomdata.hotel.name} </h2>
          <span>( {roomdata.roomtype} )</span>
          <span className="text-white text-sm max-md:text-xs px-2 py-1 bg-orange-500 rounded-full">
            20% off
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <img
                  key={i}
                  src={assets.starIconFilled}
                  alt="star"
                  className="w-4 h-4"
                />
              ))}
          </div>
          <p className="font-medium max-sm:text-xs">200+ reviews</p>
        </div>
        <div className="flex gap-2 text-gray-500 text-sm">
          <img src={assets.locationIcon} alt="" />
          <p>{roomdata.hotel.city}</p>
        </div>
      </div>

      <div className="grid  grid-cols-2 max-sm:grid-cols-1 gap-2 md:p-15 ">
        <div>
          <img className="rounded-xl" src={images[0]} alt="" />
        </div>
        <div className="grid grid-cols-2 gap-1">
          {images.map((x, id) => (
            <img
              onClick={(e) => {
                let newimages = [...images];
                let t = newimages[id];
                newimages[id] = newimages[0];
                newimages[0] = t;
                setimages(newimages);
              }}
              className="rounded-xl"
              key={id}
              src={x}
              alt=""
            />
          ))}
        </div>
      </div>

      <div className="flex justify-between px-15">
        <span className="text-4xl font-medium">
          Experience Luxury Like never
        </span>
        <span className="text-4xl font-medium">
          ${roomdata.price}/
          <span className="text-xl ">per night</span>
        </span>
      </div>
      <div className="flex gap-2 px-15 py-2">
        {roomdata.amenities.map((ele, idx) => {
          return (
            <div
              key={idx}
              className="bg-gray-200 rounded-xl py-1 px-3 text-sm max-sm:text-xs"
            >
              {ele}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center py-2 border-y border-gray-200">
        <form onSubmit={handlesubmit} className="bg-white  text-gray-500 rounded-lg px-6 sm:py-4 py-2   flex flex-col flex-wrap sm:flex-row max-md:items-start gap-2 sm:gap-4 max-md:mx-auto">
          <div>
            <div className="flex items-center gap-2">
              <img className="h-4" src={assets.calenderIcon} alt="" />
              <label htmlFor="checkIn">Check in</label>
            </div>
            <input
            onChange={handleall}
            value={formdata.inn}
            name="inn"
              id="checkIn"
              type="date"
              className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <img className="h-4" src={assets.calenderIcon} alt="" />
              <label htmlFor="checkOut">Check out</label>
            </div>
            <input
            onChange={handleall}
            value={formdata.out}
              name="out"
              type="date"
              className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            />
          </div>

          <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
            <label htmlFor="guests">Guests</label>
            <input
              min={1}
              max={4}
              name="guests"
              id="guests"
              type="number"
              className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16"
              placeholder="0"
              onChange={handleall}
              value={formdata.guests}
            />
          </div>

          <button type="submit" className="flex items-center justify-center gap-1 rounded-md bg-black p-2 text-white my-auto cursor-pointer max-md:w-full max-md:py-1">
            <img className="h-7" src={assets.searchIcon} alt="" />
            <span>Book Now</span>
          </button>
        </form>
      </div>

      <div className="mt-10 space-y-2">
        <div>
          <div className="flex items-center">
            <img src={assets.homeIcon} alt="" />
            <span className=" font-bold">Clean Room</span>
          </div>
          <p className="text-gray-500">
            You will have the cleanest room for yourself .
          </p>
        </div>
        <div>
          <div className="flex items-center">
            <img src={assets.homeIcon} alt="" />
            <span className=" font-bold">Enhanced Clean</span>
          </div>
          <p className="text-gray-500">
            This host has committed to Staybnb's cleaning process.
          </p>
        </div>
        <div>
          <div className="flex items-center">
            <img src={assets.homeIcon} alt="" />
            <span className=" font-bold">Great location</span>
          </div>
          <p className="text-gray-500">
            90% of recent guests gave the location a 5-star rating.
          </p>
        </div>
        <div>
          <div className="flex items-center">
            <img src={assets.homeIcon} alt="" />
            <span className=" font-bold">Great check-in experience</span>
          </div>
          <p className="text-gray-500">
            100% of recent guests gave the check-in process a 5-star rating.
          </p>
        </div>
        <div className="border-y border-gray-200 m-10 p-5">
          Guests will be allocated on the ground floor according to
          availability. You get a comfortable Two bedroom apartment has a true
          city feeling. The price quoted is for two guest, at the guest slot
          please mark the number of guests to get the exact price for groups.
          The Guests will be allocated ground floor according to availability.
          You get the comfortable two bedroom apartment that has a true city
          feeling.
        </div>
      </div>

      <div className="flex flex-col gap-3 mx-10 items-center justify-center">
        <img className="rounded-full" src={assets.guestsIcon} alt="" />
        <p>
          Hosted By
          <span className="font-bold">
            {}
          </span>
        </p>
        <button className="p-2 text-white bg-blue-600 rounded-xl">
          Contact now
        </button>
      </div>
    </div>
  ) : (
    <></>
  );
}

export default Room;
