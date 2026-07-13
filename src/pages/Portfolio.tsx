import { useEffect } from 'react';
import PortfolioGrid from '../components/PortfolioGrid';
import { portfolioItems } from '../data/portfolio';
import CTASection from '../components/CTASection';

const filters = ['Empresas', 'Eventos', 'Comunicação Visual', 'Eleições', 'Personalizados'];

export default function Portfolio() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="bg-gray-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Portfólio</h1>
          <p className="text-lg text-gray-300">
            Conheça alguns dos nossos trabalhos.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <PortfolioGrid items={portfolioItems} filters={filters} />
        </div>
      </section>

      <CTASection
        title="Quer ver seu projeto aqui?"
        primaryButton={{ text: 'Solicitar orçamento', to: '/orcamento' }}
      />
    </>
  );
}
