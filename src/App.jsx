import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./component/NavBar";
import Footer from "./component/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Hire from "./pages/Hire";
import Hero from "./component/Hero";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/hire-me" element={<Hire />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;