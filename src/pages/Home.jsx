import NavBar from "../component/NavBar";
import Footer from "../component/Footer";
import Hero from "../component/Hero";
import Projects from "../component/Projects";

const Home = () => {
  return (
    <>
      <NavBar />

      <main>
        <Hero />
        <Projects />
      </main>

      <Footer />
    </>
  );
};

export default Home;