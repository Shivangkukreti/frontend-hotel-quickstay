import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Dashnav from "../components/dashnav";
import { assets } from "../assets/assets";
import { useEffect } from "react";

function Dashboard() {
    let navi=useNavigate()

    // useEffect(()=>{
    //     navi('dashboard')
    // },[])
  return (
    <div>
      <Dashnav></Dashnav>
      <div className="flex">
        <div className="min-h-screen   shadow py-5  border-r border-gray-200">
          <NavLink
            className={({ isActive }) =>
              `p-3 pr-5 w-max flex justify-center items-center gap-3 max-sm:gap-1 max-sm:text-xs text-lg font-medium ${
                isActive ? "bg-blue-200 border-r-5 text-blue-700 border-blue-600" : ""
              }`
            }
            to={"dashboard"}
          >
            <img src={assets.dashboardIcon} alt="" />
            <p>
              Dash<span className="max-sm:hidden">board</span>
            </p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `p-3 pr-5 w-max flex justify-center items-center gap-3 max-sm:gap-1 max-sm:text-xs text-lg font-medium ${
                isActive ? "bg-blue-200 border-r-5 text-blue-700 border-blue-600" : ""
              }`
            }
            to={"addrooms"}
          >
            <img src={assets.addIcon} alt="" />
            <p>
              Add <span className="max-sm:hidden">Rooms</span>
            </p>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `p-3 pr-5 flex w-max justify-center items-center gap-3 max-sm:gap-1 max-sm:text-xs text-lg font-medium ${
                isActive ? "bg-blue-200 border-r-5  text-blue-700 border-blue-600" : ""
              }`
            }
            to={"listrooms"}
          >
            <img src={assets.listIcon} alt="" />
            <p>
              List <span className="max-sm:hidden">Rooms</span>
            </p>
          </NavLink>
        </div>
        <div>
          <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
