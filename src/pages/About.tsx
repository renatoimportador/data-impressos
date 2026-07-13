import { useEffect } from 'react';
import {
  Award,
  Users,
  Building2,
  Clock,
  Printer,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';

const values = [
  {
    icon: Award,
    title: 'Qualidade',
    text: 'Equipamentos de última geração e materiais de primeira linha.',
  },
  {
    icon: Users,
    title: 'Atendimento',
    text: 'Equipe dedicada para acompanhar cada etapa do seu projeto.',
  },
  {
    icon: Building2,
    title: 'Estrutura',
    text: 'Parque gráfico completo para produções de qualquer porte.',
  },
  {
    icon: Clock,
    title: 'Compromisso com prazos',
    text: 'Organização e logística para entregas no prazo.',
  },
];

const stats = [
  { number: '10.000+', label: 'Projetos realizados' },
  { number: '500+', label: 'Clientes atendidos' },
  { number: '15', label: 'Anos de experiência' },
  { number: 'Diária', label: 'Produção contínua' },
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="bg-gray-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Quem Somos</h1>
          <p className="text-lg text-gray-300">Conheça a Data Impressos.</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="Sobre a Data Impressos"
                centered={false}
              />
              <p className="text-gray-600 leading-relaxed mb-6">
                A Data Impressos é uma gráfica completa, preparada para atender
                desde pequenas demandas até grandes produções. Com anos de
                atuação no mercado, nos especializamos em oferecer soluções
                gráficas de alta qualidade para empresas, eventos, campanhas
                eleitorais e projetos personalizados.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Nossa missão é transformar ideias em materiais impressos que
                comunicam, encantam e geram resultados. Contamos com
                equipamentos modernos, uma equipe experiente e um compromisso
                inabalável com a satisfação dos nossos clientes.
              </p>
            </div>
            <div className="bg-gray-100 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <div className="text-center text-gray-400">
                <Printer className="w-16 h-16 mx-auto mb-3 opacity-50" />
                <span className="text-sm">Imagem da empresa</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            title="Nossa forma de trabalhar"
            subtitle="Pilares que sustentam a qualidade dos nossos serviços."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 bg-cyan-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-cmyk-cyan" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-sm md:text-base">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-950 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="block text-3xl md:text-4xl font-bold text-cmyk-cyan mb-1">
                  {stat.number}
                </span>
                <span className="text-gray-400 text-sm md:text-base">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Vamos trabalhar juntos?"
        primaryButton={{ text: 'Solicitar orçamento', to: '/orcamento' }}
      />
    </>
  );
}
