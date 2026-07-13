import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Megaphone,
  Monitor,
  Sticker,
  PartyPopper,
  Vote,
  Headphones,
  Scale,
  Printer,
  Truck,
  Award,
  Users,
  Zap,
  Palette,
  Layers,
  Package,
  Upload,
  FileText,
  CheckCircle,
} from 'lucide-react';

import HeroSection from '../components/HeroSection';
import SectionTitle from '../components/SectionTitle';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import SeasonalBanner from '../components/SeasonalBanner';
import BenefitCard from '../components/BenefitCard';
import PortfolioGrid from '../components/PortfolioGrid';
import CTASection from '../components/CTASection';

import { categories } from '../data/categories';
import { products } from '../data/products';
import { portfolioItems } from '../data/portfolio';

const iconMap: Record<string, React.ReactNode> = {
  Briefcase: <Briefcase className="w-6 h-6" />,
  Megaphone: <Megaphone className="w-6 h-6" />,
  Monitor: <Monitor className="w-6 h-6" />,
  Sticker: <Sticker className="w-6 h-6" />,
  PartyPopper: <PartyPopper className="w-6 h-6" />,
  Vote: <Vote className="w-6 h-6" />,
};

const benefits = [
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Impressão de alta qualidade',
    description: 'Equipamentos modernos e materiais premium',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Atendimento próximo',
    description: 'Equipe dedicada para cada projeto',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Produção rápida',
    description: 'Prazos otimizados sem perder qualidade',
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: 'Soluções personalizadas',
    description: 'Projetos sob medida para sua necessidade',
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: 'Diversidade de materiais',
    description: 'Do papel ao digital, temos tudo',
  },
];

const processSteps = [
  {
    number: 1,
    icon: <Package className="w-6 h-6" />,
    title: 'Escolha o produto',
  },
  {
    number: 2,
    icon: <Upload className="w-6 h-6" />,
    title: 'Envie sua ideia ou arte',
  },
  {
    number: 3,
    icon: <FileText className="w-6 h-6" />,
    title: 'Receba o orçamento',
  },
  {
    number: 4,
    icon: <CheckCircle className="w-6 h-6" />,
    title: 'Aprove e produza',
  },
];

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredProducts = products.filter((p) => p.featured);

  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection
        tag="Produção para Eleições 2026"
        title="Tudo para sua campanha em um só lugar."
        subtitle="Materiais gráficos para candidatos, partidos, comitês e equipes de campanha."
        primaryButton={{ text: 'Ver materiais eleitorais', to: '/eleicoes-2026' }}
        secondaryButton={{ text: 'Solicitar orçamento', to: '/orcamento' }}
      />

      {/* 2. Soluções gráficas para todos os momentos */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Soluções gráficas para todos os momentos"
            subtitle="Encontre o material ideal para cada necessidade da sua empresa, evento ou campanha."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                name={category.name}
                description={category.description}
                icon={iconMap[category.icon] || <Briefcase className="w-6 h-6" />}
                slug={category.slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Produtos em destaque */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Produtos em destaque"
            subtitle="Os materiais mais procurados pelos nossos clientes."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                description={product.description}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Eleições 2026 Banner */}
      <SeasonalBanner
        tag="Eleições 2026"
        title="Prepare sua campanha para 2026"
        subtitle="Produção gráfica para campanhas de todos os portes."
        buttonText="Conhecer linha eleitoral"
        buttonTo="/eleicoes-2026"
        benefits={[
          { icon: <Headphones className="w-5 h-5" />, text: 'Atendimento especializado' },
          { icon: <Scale className="w-5 h-5" />, text: 'Produção em escala' },
          { icon: <Printer className="w-5 h-5" />, text: 'Qualidade de impressão' },
          { icon: <Truck className="w-5 h-5" />, text: 'Entrega organizada' },
        ]}
      />

      {/* 5. Por que escolher a Data Impressos */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Por que escolher a Data Impressos"
            subtitle="Qualidade, agilidade e compromisso em cada projeto."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {benefits.map((benefit, index) => (
              <BenefitCard
                key={index}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Portfólio Preview */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Veja alguns de nossos trabalhos"
            subtitle="Projetos reais que mostram a qualidade do nosso trabalho."
          />
          <PortfolioGrid
            items={portfolioItems.slice(0, 6)}
            filters={['Empresas', 'Eventos', 'Comunicação Visual', 'Eleições', 'Personalizados']}
          />
          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-cmyk-key border-2 border-gray-300 rounded-lg hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300"
            >
              Ver portfólio completo
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Como funciona */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Como funciona"
            subtitle="Seu material impresso em 4 passos simples."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={step.number} className="relative flex flex-col items-center text-center">
                {/* Connector line (hidden on last item and on mobile) */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gray-200" />
                )}
                <div className="relative w-16 h-16 rounded-full bg-gray-50 border-2 border-gray-200 flex items-center justify-center mb-4">
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-cmyk-key text-white text-xs font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                  <span className="text-cmyk-cyan">{step.icon}</span>
                </div>
                <h3 className="text-base font-semibold text-gray-900">{step.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Section */}
      <CTASection
        title="Tem uma ideia? A gente transforma em impressão."
        primaryButton={{ text: 'Solicitar orçamento', to: '/orcamento' }}
        secondaryButton={{ text: 'Falar com a equipe', to: '/contato' }}
        dark
      />
    </>
  );
}
