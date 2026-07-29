import Navbar from "../components/Navbar";  
import Hero from "../components/Hero";  
import ServiceSection from "../components/ServiceSecion";
import Services from "./Services";
import ContactSection from "../components/ContactSection";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer"
const Home =()=>{
    return(
        <div>
           <Navbar />
           <Hero />
              <ServiceSection />
              <ContactSection />
              <AboutSection />
                <Footer />
        </div>
    )

}

export default Home;