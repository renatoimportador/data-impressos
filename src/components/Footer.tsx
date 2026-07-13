import { Link } from 'react-router-dom';
import { AtSign, Phone, Mail, MapPin, Clock } from 'lucide-react';
import logoDark from '../assets/logo-dark.png';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Produtos', to: '/produtos' },
  { label: 'Eleições 2026', to: '/eleicoes-2026' },
  { label: 'Portfólio', to: '/portfolio' },
  { label: 'Orçamento', to: '/orcamento' },
  { label: 'Quem Somos', to: '/quem-somos' },
  { label: 'Contato', to: '/contato' },
];

const productLinks = [
  { label: 'Papelaria Corporativa', to: '/produtos' },
  { label: 'Materiais Promocionais', to: '/produtos' },
  { label: 'Comunicação Visual', to: '/produtos' },
  { label: 'Adesivos e Rótulos', to: '/produtos' },
  { label: 'Eventos e Personalizados', to: '/produtos' },
  { label: 'Materiais Eleitorais', to: '/eleicoes-2026' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <img src={logoDark} alt="Data Impressos" className="h-12 w-auto" />
            <p className="text-sm leading-relaxed">
              Soluções gráficas completas para empresas, eventos, campanhas e projetos especiais. Qualidade, agilidade e atendimento personalizado.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/dataimPressos"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-cmyk-magenta transition-colors duration-300"
              >
                <AtSign size={16} className="text-white" />
              </a>
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
              >
                <Phone size={16} className="text-white" />
              </a>
              <a
                href="mailto:contato@dataimPressos.com.br"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-cmyk-cyan transition-colors duration-300"
              >
                <Mail size={16} className="text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Produtos
            </h4>
            <ul className="space-y-2">
              {productLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <Phone size={16} className="text-cmyk-cyan mt-0.5 flex-shrink-0" />
                <span>(00) 0000-0000</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Phone size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                <span>(00) 00000-0000 (WhatsApp)</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail size={16} className="text-cmyk-cyan mt-0.5 flex-shrink-0" />
                <span>contato@dataimPressos.com.br</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <AtSign size={16} className="text-cmyk-magenta mt-0.5 flex-shrink-0" />
                <span>@dataimPressos</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-cmyk-yellow mt-0.5 flex-shrink-0" />
                <span>Rua Exemplo, 123 - Centro<br />Cidade - UF, 00000-000</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Clock size={16} className="text-gray-500 mt-0.5 flex-shrink-0" />
                <span>Seg a Sex: 8h às 18h<br />Sáb: 8h às 12h</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cmyk-gradient-line" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-center text-xs text-gray-600">
          &copy; {new Date().getFullYear()} Data Impressos. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
