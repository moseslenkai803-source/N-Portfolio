import Navbar from "./components/Navbar";
import About from "./components/About";
import Contact from "./components/contact";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import useRevealOnScroll from "./hooks/useRevealOnScroll";
import "./index.css";

function App() {
  useRevealOnScroll();

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
