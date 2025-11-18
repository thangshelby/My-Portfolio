import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
  StickyNavbar,
} from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div
        className="relative z-0
      flex flex-col space-y-6
      bg-primary h-screen pb-40  overflow-auto"
      >
        <StickyNavbar />
        <div
          style={{ backgroundImage: "url('/src/assets/herobg.png')" }}
          className="bg-hero-pattern bg-cover  bg-no-repeat bg-center"
        >
          <Navbar />
          <Hero />
        </div>

        <About />
        <Experience />
        <Tech />
        <Works />
        <div className="relative z-0">
          <Contact />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
