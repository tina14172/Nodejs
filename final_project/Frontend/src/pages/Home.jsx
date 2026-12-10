import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/Herosection";
import Category from "../components/Category";
import DealsToday from "../components/Dealstoday";
import Gift from "../components/Gift";
import Seller from "../components/Seller";
import MostView from "../components/Mostview";
import Brand from "../components/Brand";



function Home(){
    return(
        <>
           <Header/>
           <HeroSection/>
           <Category/>
           <DealsToday/>
           <Gift/>
           <Seller/>
           <MostView/>
           <Brand/>
           <Footer/>
        </>
    )
}
export default Home;