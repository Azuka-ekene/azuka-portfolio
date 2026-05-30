import NavBar from "../component/NavBar";
import Footer from "../component/Footer";
import Hero from "../component/Hero";
import Projects from "../component/Projects";

const Home = () => {
  return (
    <div style={{ backgroundColor: "#000" }}>
      <NavBar />
      <Hero />
      <Projects />
      <Footer />
    </div>
  );
};

export default Home;