import { ReactLenis } from 'lenis/react';
import Hero from './components/UI/Hero';
import Projects from './components/UI/Projects';
import About from './components/UI/About';
import Contact from './components/UI/Contact';
import FluidCursor from './components/UI/FluidCursor';
import Noise from './components/UI/Noise';

function App() {
  return (
    <ReactLenis root>

      <div className="bg-dark text-primary min-h-screen w-full relative cursor-none">


        <Noise />


        <FluidCursor />


        <div className="relative z-10">
          <Hero />

          <Projects />
          <About />
          <Contact />
        </div>

      </div>
    </ReactLenis>
  );
}

export default App;