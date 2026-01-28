import { assets } from "../assets/assets";


function Testi({name,add,rating,rev,img}) {
  return (
    <div className="flex appear gap-2 eff  p-4 bg-cover flex-col bg-gray-100">
      <div className="flex gap-3">
        <img className="rounded-full bg-black p-2" src={assets.userIcon} alt="" />
        <div>
            <h2 className=" font-medium ">{name} </h2>
        <p className="text-xs ">
          {add}
        </p> 
        </div>
       
      </div>
      <div className="text-xs flex gap-1 ">
       {Array(rating).fill(0).map( (_,i) => (
          <img key={i} src={assets.starIconFilled} alt="star" className="w-4 h-4" />
        ))}
      </div>
      <div className=" text-sm ">
        {rev}
      </div>
    </div>
  );
}

export default Testi;
