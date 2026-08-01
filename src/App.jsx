import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
//import CaseStudy from "./components/CaseStudy";//
import ProblemStatement from "./components/ProblemStatement";
import UserResearch from "./components/UserResearch";
//import CompetitiveAnalysis from "./components/CompetitiveAnalysis";//
import UserFlow from "./components/UserFlow";
import MVP from "./components/MVP";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <ProblemStatement />
      <UserResearch />
      <UserFlow />
      <MVP />
      <Footer />
    </>
  );
}

export default App;