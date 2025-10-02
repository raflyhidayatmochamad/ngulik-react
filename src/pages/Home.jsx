import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Courses from "../components/Courses.jsx";
import Tutors from "../components/Tutors.jsx";
import Partners from "../components/Partners.jsx";
import Contact from "../components/Contact.jsx";
import { homeSection } from "../data/HomeSection";
import parse from "html-react-parser";

import "../styles/Home.css";
import "../styles/Tutors.css";
import "../styles/Partners.css";
import "../styles/Contact.css";


function Home() {
  return (
    <>
      <Navbar />
      <div className="wrapper">
        {/* home section */}
        <section id="home">
          <img src={homeSection.image} alt="home" />
          <div className="kolom">{parse(homeSection.content)}</div>
        </section>

        {/* imported components */}
        <Courses />
        <Tutors />
        <Partners />
      </div>

      <Contact />
      <Footer />
    </>
  );
}

export default Home;
