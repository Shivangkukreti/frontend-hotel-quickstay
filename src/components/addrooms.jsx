import { useState } from "react";
import { assets } from "../assets/assets";
import { useContext } from "react";
import { Appcontext } from "../appcontext";
import axios from "axios";

function Addrooms() {
  let [images, setimages] = useState([]);
  let [amenities, setamenities] = useState([]);
  let {url,getToken}=useContext(Appcontext)
  const [formdata, setform] = useState({ roomtype: "Single Bed", price: 1 });

  function handleall(event) {
    const { name, value } = event.target;
    setform((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handlesubmit(event) {
    event.preventDefault();
    let x = { ...formdata, amenities ,images }; 
    setform({ roomtype: "Single Bed", price: 1 });
    setamenities([]);
    setimages([])
    let token=await getToken()
    let newform= new FormData()
    newform.append('roomtype',x.roomtype)
    newform.append('price',x.price)
    x.amenities.forEach((amenity)=>{
        newform.append('amenities',amenity)
    }
    )
    x.images.forEach((img,idx)=>{
      newform.append('images',img)
    })
    let {data}=await axios.post(url+'/room/addroom',newform,{headers:{Authorization:`Bearer ${token}`}})
    if (data.success) {
        alert(data.message)
    } else{
        alert(data.message)
    }
    console.log(x);
    
  }

  function changeamen(val, ifselect) {
    if (ifselect) {
      setamenities((prev) => [...prev, val]);
    } else {
      setamenities((prev) => prev.filter((e) => e != val));
    }
  }

  return (
    <div className="sm:p-10">
      <h1 className="text-4xl font-medium my-2">Add Rooms</h1>
      <p className="text-gray-500 max-sm:text-xs">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad aut qui
        debitis libero doloremque odit. Dignissimos sequi atque, natus tempora
        magni harum assumenda illum, explicabo voluptatem unde laudantium
        dolores maxime.
      </p>
      <form className="mt-10">
        <h2 className="font-medium">Images</h2>
        <div className="flex gap-2 flex-wrap">
          <label>
            <input
              onChange={(e) => {
                let file = e.target.files[0];
                if (file) {
                  setimages((prev) => [...prev, file]);
                }
              }}
              type="file"
              className="hidden"
              id=""
            />
            <img
            className="h-20"
              src={
                images[0] ? URL.createObjectURL(images[0]) : assets.uploadArea
              }
              alt=""
            />
          </label>
          <label>
            <input
              onChange={(e) => {
                let file = e.target.files[0];
                if (file) {
                  setimages((prev) => [...prev, file]);
                }
              }}
              type="file"
              className="hidden"
              id=""
            />
            <img
            className="h-20"
              src={
                images[1] ? URL.createObjectURL(images[1]) : assets.uploadArea
              }
              alt=""
            />
          </label>
          <label>
            <input
              onChange={(e) => {
                let file = e.target.files[0];
                if (file) {
                  setimages((prev) => [...prev, file]);
                }
              }}
              type="file"
              className="hidden"
              id=""
            />
            <img
            className="h-20"
              src={
                images[2] ? URL.createObjectURL(images[2]) : assets.uploadArea
              }
              alt=""
            />
          </label>
          <label>
            <input
              onChange={(e) => {
                let file = e.target.files[0];
                if (file) {
                  setimages((prev) => [...prev, file]);
                }
              }}
              type="file"
              className="hidden"
              id=""
            />
            <img
            className="h-20"
              src={
                images[3] ? URL.createObjectURL(images[3]) : assets.uploadArea
              }
              alt=""
            />
          </label>
        </div>
        <div className="mt-5 font-medium flex gap-5">
          <div>
            <h2>Room Type</h2>
            <select
              name="roomtype"
              onChange={handleall}
              value={formdata.room}
              className="p-1 text-gray-500 outline-none border rounded"
            >
              <option disabled hidden defaultValue="Select Room Type">
                Select Room Type
              </option>
              <option value="Single Bed">Single Bed</option>
              <option value="Double Bed">Double Bed</option>
              <option value="Family Suite">Faimly Suite</option>
            </select>
          </div>
          <div>
            <h2>Price Per Night</h2>
            <input
              name="price"
              onChange={handleall}
              value={formdata.price}
              min={0}
              className="  p-1 outline-none border rounded"
              type="number"
            />
          </div>
        </div>
        <div className="mt-5">
          <h2 className="font-medium">Amenities</h2>
          <div className="flex justify-around mt-2 flex-wrap">
            <label className="flex justify-center items-center">
              <input
                checked={amenities.includes("Free Wifi")}
                onChange={(e) => changeamen(e.target.value, e.target.checked)}
                value="Free Wifi"
                type="checkbox"
                name=""
                id=""
              />
              <p className="text-gray-600">Free Wifi</p>
            </label>
            <label className="flex justify-center items-center">
              <input
                checked={amenities.includes("Free Breakfast")}
                onChange={(e) => changeamen(e.target.value, e.target.checked)}
                value="Free Breakfast"
                type="checkbox"
                name=""
                id=""
              />
              <p className="text-gray-600">Free Breakfast</p>
            </label>
            <label className="flex justify-center items-center">
              <input
                checked={amenities.includes("Room Service")}
                onChange={(e) => changeamen(e.target.value, e.target.checked)}
                value="Room Service"
                type="checkbox"
                name=""
                id=""
              />
              <p className="text-gray-600">Room Service</p>
            </label>
            <label className="flex justify-center items-center">
              <input
                checked={amenities.includes("Mountain View")}
                onChange={(e) => changeamen(e.target.value, e.target.checked)}
                value="Mountain View"
                type="checkbox"
                name=""
                id=""
              />
              <p className="text-gray-600">Mountain View</p>
            </label>
            <label className="flex justify-center items-center">
              <input
                checked={amenities.includes("Pool Access")}
                onChange={(e) => changeamen(e.target.value, e.target.checked)}
                value="Pool Access"
                type="checkbox"
                name=""
                id=""
              />
              <p className="text-gray-600">Pool Access</p>
            </label>
          </div>
        </div>
        <button
          onClick={handlesubmit}
          className="mt-10 text-white p-2 bg-blue-600 rounded block mx-auto"
        >
          Add Rooms
        </button>
      </form>
    </div>
  );
}

export default Addrooms;
