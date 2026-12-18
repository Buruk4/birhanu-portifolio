import Navbar from "./Components/Navbar/Navbar.jsx";
import Hero from "./Components/Hero/Hero.jsx";
import About from "./Components/About/About.jsx";
import Service from "./Components/Service/Service.jsx";
import MyWork from "./Components/MyWork/MyWork.jsx";
import Contact from "./Components/Contact/Contact.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import ScrollProgress from "./Components/ScrollProgress/ScrollProgress.jsx";
import BackToTop from "./Components/BackToTop/BackToTop.jsx";

const App = () => {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Service />
        <MyWork />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
};

export default App;
