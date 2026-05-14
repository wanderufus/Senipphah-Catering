import Navbar from "../components/Navbar";  
import Hero from "../components/Hero";  
import ServiceSection from "../components/ServiceSecion";
import Services from "./Services";
import ContactSection from "../components/ContactSection";
const Home =()=>{
    return(
        <div>
           <Navbar />
           <Hero />
              <ServiceSection />
              <ContactSection />
        </div>
    )

}

export default Home;