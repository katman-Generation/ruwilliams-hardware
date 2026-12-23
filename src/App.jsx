
import Navbar from './components/Navbar';

import Hero from './sections/Hero';
import Categories from './sections/Categories';
import Contact from './sections/Contact';

import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Categories />
        <Contact />
      </main>
    </>
  );
}

export default App;