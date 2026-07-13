import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Elections from './pages/Elections';
import Portfolio from './pages/Portfolio';
import Budget from './pages/Budget';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-[calc(3px+4rem)] lg:pt-[calc(3px+5rem)]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produtos" element={<Products />} />
            <Route path="/eleicoes-2026" element={<Elections />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/orcamento" element={<Budget />} />
            <Route path="/quem-somos" element={<About />} />
            <Route path="/contato" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
