import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

function Card({ image ,tag,id}) {
  let navi=useNavigate()
  return (
    <div onClick={()=>navi(`/rooms/${id}`)} className="flex  eff flex-col hover:scale-101 duration-200  rounded-xl max-w-fit shadow-2xl overflow-hidden">
      <div className="relative">
       {tag && <span className="absolute top-2 left-2 bg-white/85 rounded-xl px-2 text-gray-500 text-xs"> {tag} </span>}
        <img className="" src={image} alt="" />
      </div>
      <div className="p-3  space-y-0.5">
        <div className="flex justify-between  items-center">
          <span className="max-sm:text-xs">The Grand resort</span>
          <span className="flex sm:gap-2 gap-1 max-sm:text-xs">
            <img src={assets.starIconFilled} alt="" /> 4.9
          </span>
        </div>
        <div className="flex gap-2 text-gray-500 max-sm:text-xs text-sm">
          <img src={assets.locationIcon} alt="" /> Maldives
        </div>

        <div className="flex justify-between items-center ">
          <span className="font-medium max-sm:text-xs w-full">
            $450/ <p className="inline text-sm text-gray-500 max-sm:text-xs">night</p>
          </span>
          <span className="border border-gray-300  max-sm:text-xs cursor-pointer hover:font-medium hover:bg-gray-50  sm:text-sm rounded p-1 w-full  text-center">
            View Details
          </span>
        </div>
      </div>
    </div>
  );
}

export default Card;
