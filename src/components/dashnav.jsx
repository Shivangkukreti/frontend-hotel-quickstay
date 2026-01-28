import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { UserButton,useUser } from "@clerk/clerk-react";
function Dashnav() {
  let navi=useNavigate()
    let { user } = useUser();
    return ( 
        <div className="container px-5 md:px-20 py-2.5 flex justify-between border-b border-gray-200">
            <div><img onClick={()=>navi('/')}  className="invert" src={assets.logo} alt="" /></div>
          <UserButton></UserButton>
        </div>
     );
}

export default Dashnav;