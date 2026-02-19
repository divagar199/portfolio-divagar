import { useEffect, useState, useMemo } from 'react';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { motion } from "framer-motion";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
// Import image (Uncomment this line after adding your photo to src/assets/)
// import profilePic from "./assets/divagar.jpg"; 
const profilePic = "https://placehold.co/400x400/2D2B55/00E5FF?text=Your+Photo"; // Temporary Placeholder

function App() {
  const [init, setInit] = useState(false);

  // Initialize tsparticles
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const options = useMemo(
    () => ({
      background: {
        color: {
          value: "#2D2B55", // Deep Purple
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
          onHover: {
            enable: true,
            mode: "repulse",
          },
          resize: true,
        },
        modes: {
          push: {
            quantity: 4,
          },
          repulse: {
            distance: 150,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: ["#FF007F", "#00E5FF", "#FFD700", "#00FF9F"], // Multi-colored particles
        },
        links: {
          color: "#ffffff",
          distance: 150,
          enable: true,
          opacity: 0.2,
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: true,
          speed: 3, // Faster, more energetic
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 80,
        },
        opacity: {
          value: 0.8,
        },
        shape: {
          type: ["circle", "triangle", "star"], // Anime shapes
        },
        size: {
          value: { min: 3, max: 6 },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  if (!init) return <div className="bg-primary h-screen flex justify-center items-center text-accent text-2xl font-display animate-pulse">Loading Anime World...</div>;

  return (
    <div className="relative text-white min-h-screen font-sans">
      {/* Anime Background */}
      <Particles
        id="tsparticles"
        options={options}
        className="absolute inset-0 z-0"
      />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 relative z-20 w-full overflow-hidden gap-10">

        {/* Text Content */}
        <div className="flex-1 text-center md:text-left z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="inline-block py-1 px-3 rounded-full bg-accent/20 border border-accent text-accent font-bold mb-4"
          >
            ✨ Hello World!
          </motion.div>

          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-display font-bold mb-4 tracking-tight drop-shadow-lg"
          >
            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-warning to-highlight relative">
              Divagar
              {/* Decorative squiggles */}
              <svg className="absolute -bottom-2 w-full h-3 text-warning" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted mb-8 max-w-lg mx-auto md:mx-0 font-medium"
          >
            Full Stack <span className="text-highlight">MERN Developer</span>.
            Turning complex problems into <span className="text-warning">colorful solutions</span>.
          </motion.p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-x-4 flex flex-col md:flex-row gap-4 justify-center md:justify-start"
          >
            <a href="#projects" className="px-8 py-4 bg-accent text-white font-bold rounded-xl hover:bg-white hover:text-accent transition-all shadow-[0_4px_0_rgb(180,0,80)] hover:shadow-none translate-y-0 hover:translate-y-1">
              View My Work 🚀
            </a>
            <a href="#contact" className="px-8 py-4 border-2 border-highlight text-highlight font-bold rounded-xl hover:bg-highlight hover:text-primary transition-colors shadow-[0_0_15px_rgba(0,229,255,0.4)]">
              Contact Me 📧
            </a>
          </motion.div>
        </div>

        {/* Anime Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="flex-1 relative max-w-md"
        >
          {/* Background Blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-highlight/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/30 rounded-full blur-3xl animate-pulse delay-700"></div>

          {/* Image Container with Anime Border */}
          <div className="relative z-10 w-80 h-80 md:w-96 md:h-96 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent to-warning rounded-[2rem] rotate-6"></div>
            <div className="absolute inset-0 bg-white rounded-[2rem] -rotate-3 border-4 border-black box-border overflow-hidden">
              {/* Placeholder logic: show text if image verify fails, but try to load image */}
              <img
                src={profilePic}
                alt="Divagar"
                className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700"
                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
              />
              <div className="hidden absolute inset-0 bg-secondary flex-col items-center justify-center text-center p-4">
                <span className="text-6xl mb-2">🧑‍💻</span>
                <span className="text-muted font-bold">Image Needed</span>
                <span className="text-xs text-gray-400 mt-2">Check path: src/assets/divagar.jpg</span>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-4 -right-4 bg-warning text-primary font-bold py-2 px-6 rounded-lg border-2 border-black shadow-[4px_4px_0_black]"
            >
              LVL 99 Dev
            </motion.div>
          </div>
        </motion.div>

      </section>

      {/* Components */}
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
