import { useState, useEffect } from "react";
// import About from "./components/About";
// import Chatbox from "./components/Chatbox";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import ThemeToggle from "./components/ThemeToggle";
import Loader from "./components/Loader";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <Loader /> 
      ) : (
        <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900">
          <div className="fixed top-0 -z-10 h-full w-full">
            <div
              className="absolute top-0 z-[-2] h-screen w-screen 
            dark:bg-neutral-950 dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] 
            light:bg-white light:bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"
            ></div>
          </div>
          <div className="container mx-auto px-8">
            <Navbar />
            <Hero />
            {/* <About /> */}
            <Technologies />
            <Experience />
            <Projects />
            <Contact />
            {/* <Chatbox /> */}
            <ThemeToggle />
            <Footer />
          </div>
        </div>
      )}
    </>
  );
};

export default App;
