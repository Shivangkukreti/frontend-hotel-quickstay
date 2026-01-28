import Dateform from "./dateform";

function Hero() {
    return ( 
        <div className="flex flex-col gap-1 sm:gap-3 items-start justify-center px-6 md:px-16 lg:px-25
         bg-[url('/src/assets/heroImage.png')] bg-no-repeat bg-cover bg-center h-screen">
            <div className="px-4 py-1 rounded-3xl text-white max-sm:text-xs bg-gray-100/30 mt-20 sm:mt-35">
                The Ultimate Hotel Experience
            </div>
            <div className="text-white md:text-3xl text-xl  lg:text-5xl ">
                Discover Your Perfect <br /> Getaway Destination
            </div>
            <p className="text-white max-sm:hidden max-md:text-xs">
                Uncontrooled luxury and comfort await at the world's most exclusive <br />Hotels and resort.
                Start your journey today.
            </p>
            <div className="mx-auto">
                <Dateform></Dateform>
            </div>
        </div>
     );
}

export default Hero;