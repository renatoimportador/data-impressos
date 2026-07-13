import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Vote,
  Flag,
  Eye,
  Car,
  Building,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';

const electionCategories = [
  { id: 'todos', name: 'Todos', icon: Vote },
  { id: 'distribuicao', name: 'Materiais de distribuição', icon: Vote },
  { id: 'rua', name: 'Materiais para rua', icon: Flag },
  { id: 'comunicacao', name: 'Comunicação visual', icon: Eye },
  { id: 'veiculos', name: 'Materiais para veículos', icon: Car },
  { id: 'comites', name: 'Materiais para comitês', icon: Building },
  { id: 'personalizados', name: 'Materiais personalizados', icon: Sparkles },
];

const electionSubcategories: Record<string, string[]> = {
  distribuicao: ['santinhos', 'praguinhas', 'dobradinhas', 'colinhas'],
  rua: ['bandeiras-eleicoes', 'cartazes-eleicoes', 'faixas-eleicoes', 'wind-banners-eleicoes'],
  comunicacao: ['backdrops-eleicoes', 'faixas-eleicoes'],
  veiculos: ['adesivos-para-carro'],
  comites: ['materiais-para-comite', 'backdrops-eleicoes'],
  personalizados: ['bandeiras-eleicoes', 'wind-banners-eleicoes'],
};

const kits = [
  {
    name: 'Kit Campanha Essencial',
    description: 'Santinhos, praguinhas, adesivos e bandeiras para iniciar sua campanha.',
    items: ['Santinhos', 'Praguinhas', 'Adesivos', 'Bandeiras'],
  },
  {
    name: 'Kit Rua',
    description: 'Bandeiras, faixas, wind banners e cartazes para máxima visibilidade.',
    items: ['Bandeiras', 'Faixas', 'Wind Banners', 'Cartazes'],
  },
  {
    name: 'Kit Comitê',
    description: 'Backdrop, materiais para comitê, credenciais e pasta personalizada.',
    items: ['Backdrop', 'Materiais para comitê', 'Credenciais', 'Pasta personalizada'],
  },
  {
    name: 'Kit Comunicação Visual',
    description: 'Fachada, backdrop, wind banners e materiais de identificação visual.',
    items: ['Fachada', 'Backdrop', 'Wind Banners', 'Materiais de identificação visual'],
  },
];

export default function Elections() {
  const [activeFilter, setActiveFilter] = useState('todos');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const electionProducts = products.filter(
    (product) => product.category === 'eleicoes-2026'
  );

  const filteredProducts =
    activeFilter === 'todos'
      ? electionProducts
      : electionProducts.filter((product) =>
          electionSubcategories[activeFilter]?.includes(product.id)
        );

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gray-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-sm font-medium rounded-full mb-6">
            Eleições 2026
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Materiais gráficos para Eleições 2026
          </h1>
          <p className="text-lg text-gray-300">
            Tudo que sua campanha precisa, da rua ao comitê.
          </p>
        </div>
      </section>

      {/* Election Products */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            title="Materiais para campanha"
            subtitle="Selecione uma categoria para filtrar os produtos eleitorais."
          />

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {electionCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === cat.id
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  description={product.description}
                  image={product.image}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-12">
              Nenhum produto encontrado nesta categoria.
            </p>
          )}
        </div>
      </section>

      {/* Campaign Kits */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            title="Monte seu kit de campanha"
            subtitle="Kits prontos com os materiais essenciais para cada etapa da sua campanha."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kits.map((kit) => (
              <div
                key={kit.name}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-8 flex flex-col"
              >
                <h3 className="text-xl font-bold text-white mb-3">
                  {kit.name}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {kit.description}
                </p>
                <ul className="space-y-2 mb-8 flex-1">
                  {kit.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-gray-300 text-sm"
                    >
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/orcamento"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-cmyk-cyan rounded-lg hover:brightness-110 transition-all duration-300 w-full"
                >
                  Solicitar orçamento do kit
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Precisa de atendimento personalizado para sua campanha?"
        primaryButton={{ text: 'Solicitar orçamento', to: '/orcamento' }}
        secondaryButton={{ text: 'Fale conosco', to: '/contato' }}
        dark
      />
    </>
  );
}
