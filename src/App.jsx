import { useState } from "react";
import Navigasi from "./Sections/Navigasi";
import Home from "./Sections/Home";
import About from "./Sections/About";
import Keahlian from "./Sections/Keahlian";
import Kontak from "./Sections/Kontak";
import Footer from "./Sections/Footer";
function App() {
  return (
    <>
      <Navigasi />
      <Home />
      <About />
      <Keahlian />
      <Kontak />
      <Footer />
    </>
  );
}



export default App;
