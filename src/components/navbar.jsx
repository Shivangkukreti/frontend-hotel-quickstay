import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { useContext } from "react";
import { Appcontext } from "../appcontext";

const Navbar = () => {
  let {userdata,setlogin}=useContext(Appcontext)
  let { openSignIn } = useClerk();
  let { user } = useUser();
    let navi=useNavigate()
    let location=useLocation()
  const navLinks = [
    { name: "Hotels", path: "/allrooms" },
    { name: "Experience", path: "/" },
    { name: "About", path: "/" },
    user && { name: "My-bookings", path: "/bookings" },
  ].filter(Boolean);

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (location.pathname!=="/") {
      setIsScrolled(true)
      return
    }else{
      setIsScrolled(false)
    }
    setIsScrolled(prev=>location.pathname!=="/"?true:prev)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0  w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-5 ${
        isScrolled
          ? "bg-white/80 shadow-md   text-gray-700 backdrop-blur-lg py-3 md:py-4"
          : "py-4 md:py-6"
      }`}
    >
      {/* Logo */}
      <Link to={"/"}>
        <img className={isScrolled? "invert": ""}  src={assets.logo} alt="" />
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, i) => (
          <a
            key={i}
            href={link.path}
            className={`group flex flex-col gap-0.5 ${
              isScrolled ? "text-gray-700" : "text-white"
            }`}
          >
            {link.name}
            <div
              className={`${
                isScrolled ? "bg-gray-700" : "bg-white"
              } h-0.5 w-0 group-hover:w-full transition-all duration-300`}
            />
          </a>
        ))}
        {
           userdata && userdata.hashotel?<button onClick={()=>navi('/owner/dashboard')}
            className={`border px-4 py-1 text-sm font-light rounded-full cursor-pointer ${
              isScrolled ? "text-black" : "text-white"
            } transition-all`}
          >
            Dashboard
          </button>:<button onClick={()=>setlogin(true) }
          className={`border px-4 py-1 text-sm font-light rounded-full cursor-pointer ${
            isScrolled ? "text-black" : "text-white"
          } transition-all`}
        >
          Register
        </button>
        }
        
      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-4">
        <img
          className={`${isScrolled && "invert"} h-7`}
          src={assets.searchIcon}
          alt=""
        />
        {user ? (
          <UserButton/> 
        ) : (
          <button
            onClick={() => openSignIn()}
            className={`px-8 py-2.5 rounded-full ml-4 transition-all duration-500 ${
              isScrolled ? "text-white bg-black" : "bg-white text-black"
            }`}
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 md:hidden">
        
        {user ? (
          <UserButton/> 
        ) : (
          <button
            onClick={() => openSignIn()}
            className={`px-8 max-sm:px-5 py-2.5 rounded-full ml-4 max-sm:text-xs transition-all duration-500 ${
              isScrolled ? "text-white bg-black" : "bg-white text-black"
            }`}
          >
            Login
          </button>
        )}<img
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`${isScrolled && "invert"} h-4`}
          src={assets.menuIcon}
          alt=""
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          className="absolute top-4 right-4"
          onClick={() => setIsMenuOpen(false)}
        >
          <img className="h-7" src={assets.closeIcon} alt="" />
        </button>

        {navLinks.map((link, i) => (
          <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
            {link.name}
          </a>
        ))}

        <button onClick={()=>navi('/owner/dashboard')} className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer transition-all">
          Dashboard
        </button>
       
      </div>
    </nav>
  );
};
export default Navbar;
