import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Features } from './components/Features';
import { Cta } from './components/Cta';
import { Footer } from './components/Footer';

export function App() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Stats />
        <Features />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
