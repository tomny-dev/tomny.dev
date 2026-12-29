import { MarketingLayout } from "@tomny-dev/uzi";
import Navbar from "./components/NavBar";
import About from "./components/About";
import Projects from "./components/Projects";

function App() {
  return (
    <MarketingLayout className="portfolio-app">
      <Navbar />
      <main className="portfolio-main">
        <About />
        <Projects />
      </main>
    </MarketingLayout>
  );
}

export default App;
