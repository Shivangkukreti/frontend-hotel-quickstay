import Exclusive from "../components/exclusive";
import Featured from "../components/featured";
import Footer from "../components/footer";
import Hero from "../components/hero";
import Stay from "../components/stay";
import Testibox from "../components/testibox";

function Home() {
    return ( 
        <>
        <Hero></Hero>
        <Featured></Featured>
        <Exclusive></Exclusive>
        <Testibox></Testibox>
        <Stay></Stay>
        <Footer></Footer>
        </>
     );
}

export default Home;