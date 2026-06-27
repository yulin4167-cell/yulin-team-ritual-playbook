import './App.css';
import Nav from './components/Nav';
import Hero from './components/Hero';
import RitualLibrary from './components/RitualLibrary';
import DesignCritique from './components/DesignCritique';
import Retrospective from './components/Retrospective';
import AICoach from './components/AICoach';
import Recommender from './components/Recommender';
import Rationale from './components/Rationale';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app">
      <Nav />
      <main>
        <Hero />
        <RitualLibrary />
        <DesignCritique />
        <Retrospective />
        <AICoach />
        <Recommender />
        <Rationale />
      </main>
      <Footer />
    </div>
  );
}
