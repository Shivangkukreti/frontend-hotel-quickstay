import { useContext, useEffect } from "react";
import { Appcontext } from "../appcontext";
import { useState } from "react";
import axios from "axios";

function Login() {
    let {setlogin,getToken,url,getuser}=useContext(Appcontext)
    const [formdata, setform] = useState({name:"",address:"",contact:"",city:"New York"});
    
    function handleall(event) {
      const { name, value } = event.target;
      setform(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    async function handlesubmit(event) {
      event.preventDefault();
      console.log(formdata);
        let token=await getToken()
      let {data}=await axios.post(url+'/hotel/addhotel',formdata,{headers:{Authorization:`Bearer ${token}`}})
      if (data.success) {
        alert(data.message)
      }else{
        alert(data.message)
      }
      setform({name:"",address:"",contact:"",city:"New York"});
      getuser()
      setlogin(false)
    }

    useEffect(()=>{
        document.body.style.overflow='hidden'
        return()=>{
            document.body.style.overflow='unset'
        }
    },[])

    return ( 
        <div className="absolute top-0 left-0 bottom-0 right-0 z-10  backdrop-blur-sm flex justify-center items-center">
            <form className="flex relative bg-white px-10 py-5 rounded-2xl shadow flex-col gap-3 ">
                <h2 onClick={()=>setlogin(false)} className="absolute right-5 text-xl font-bold animate-bounce hover:animate-none cursor-pointer">x</h2>
                <h2 className="text-2xl font-medium text-center">Register Your Hotel</h2>
                <label className="text-gray-500 font-medium ">
                    <p>Hotel Name</p>
                    <input onChange={handleall} value={formdata.name} className="p-2 outline-none border rounded-xl border-gray-200" placeholder="Type here" type="text" name="name" />
                </label>
                <label className="text-gray-500 font-medium ">
                    <p>Phone</p>
                    <input onChange={handleall} value={formdata.contact} className="p-2 outline-none border rounded-xl border-gray-200" placeholder="Type here" type="tel" name="contact" />
                </label>
                <label className="text-gray-500 font-medium ">
                    <p>Address</p>
                    <input onChange={handleall} value={formdata.address} className="p-2 outline-none border rounded-xl border-gray-200" placeholder="Type here" type="text" name="address" />
                </label>
                <label className="text-gray-500 font-medium ">
                    <p>City</p>
                    <select onChange={handleall} value={formdata.city} className="outline-none border p-2 rounded-xl border-gray-200" name="city" id="">
                        <option value="New york">New York</option>
                         <option value="France">France</option>
                          <option value="Pune">Pune</option>
                           <option value="Delhi">Delhi</option>
                    </select>
                </label>
                <button onClick={handlesubmit} className="bg-blue-600 text-white p-2 rounded-xl">Register</button>
            </form>
        </div>
     );
}

export default Login;