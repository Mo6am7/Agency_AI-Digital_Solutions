import { useState } from "react";
import { motion } from "motion/react";
import Cursor from "./components/Cursor/Cursor";
import "./App.css";
import { Navbar } from "./components/Navbar";
import Hero from "./components/Hero/Hero";
import TrustedBy from "./components/TrustedBy/TrustedBy";
import Services from "./components/Services/Services";
import OurWork from "./components/OurWork/OurWork";
import Teams from "./components/Teams/Teams";
import ContactUs from "./components/ContactUs/ContactUs";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer/Footer";

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay: delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light",
  );

  return (
    <div className="bg-white dark:bg-black min-h-screen  transition-colors duration-300 relative">
      <Cursor />
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme} />
      <FadeIn delay={0.2}>
        <Hero />
      </FadeIn>
      <FadeIn delay={0.1}>
        <TrustedBy />
      </FadeIn>
      <FadeIn delay={0.1}>
        <Services />
      </FadeIn>
      <FadeIn delay={0.1}>
        <OurWork />
      </FadeIn>
      <FadeIn delay={0.1}>
        <Teams />
      </FadeIn>
      <FadeIn delay={0.1}>
        <ContactUs />
      </FadeIn>
      <Footer />
    </div>
  );
}

export default App;
