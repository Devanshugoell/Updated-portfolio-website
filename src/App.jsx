import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Technologies from "./components/Technolgies";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
// import Experience from "./components/Experience";

function App() {
   const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return loading ? (
    <Preloader />
  ) : (
    <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-purple-500 selection:text-cyan-50 ">
      <div className="fixed top-0 -z-10 h-full w-full">
        <div className="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      </div>
      <div className="container mx-auto md:px-12 lg:px-16 sm:px-8 px-4">
        <Navbar />
        <Hero />
        <Technologies />
        {/* <Experience /> */}
        <Projects />
        <Footer />
      </div>
    </div>
  );
}

export default App;
