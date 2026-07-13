import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, AtSign, MessageCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const contactInfo = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '(00) 00000-0000',
  },
  {
    icon: Phone,
    label: 'Telefone',
    value: '(00) 0000-0000',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'contato@dataimpressos.com.br',
  },
  {
    icon: AtSign,
    label: 'Instagram',
    value: '@dataimpressos',
  },
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'Rua Exemplo, 123 - Centro, Cidade - UF',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: 'Seg a Sex: 8h às 18h | Sáb: 8h às 12h',
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setForm({ name: '', email: '', whatsapp: '', subject: '', message: '' });
  };

  return (
    <>
      <section className="bg-gray-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contato</h1>
          <p className="text-lg text-gray-300">Fale com a gente.</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionTitle title="Nossos canais" centered={false} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="bg-gray-50 rounded-xl p-5 flex items-start gap-4"
                    >
                      <div className="w-10 h-10 bg-cyan-50 rounded-lg flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-cmyk-cyan" />
                      </div>
                      <div>
                        <span className="block text-sm font-medium text-gray-700">
                          {item.label}
                        </span>
                        <span className="text-gray-600 text-sm">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <SectionTitle title="Envie uma mensagem" centered={false} />
              <form onSubmit={handleSubmit} className="space-y-4 mt-8">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                  <input type="text" id="contact-name" name="name" value={form.name} onChange={handleChange} required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-cmyk-cyan focus:border-cmyk-cyan outline-none transition-colors" placeholder="Seu nome completo" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                    <input type="email" id="contact-email" name="email" value={form.email} onChange={handleChange} required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-cmyk-cyan focus:border-cmyk-cyan outline-none transition-colors" placeholder="seu@email.com" />
                  </div>
                  <div>
                    <label htmlFor="contact-whatsapp" className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                    <input type="tel" id="contact-whatsapp" name="whatsapp" value={form.whatsapp} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-cmyk-cyan focus:border-cmyk-cyan outline-none transition-colors" placeholder="(00) 00000-0000" />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700 mb-1">Assunto</label>
                  <input type="text" id="contact-subject" name="subject" value={form.subject} onChange={handleChange} required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-cmyk-cyan focus:border-cmyk-cyan outline-none transition-colors" placeholder="Sobre o que deseja falar?" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
                  <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} required rows={5} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-cmyk-cyan focus:border-cmyk-cyan outline-none transition-colors resize-none" placeholder="Escreva sua mensagem..." />
                </div>
                <button type="submit" className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gray-200 rounded-2xl h-80 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium text-lg">Mapa em breve</p>
              <p className="text-gray-400 text-sm mt-1">A localização será exibida aqui.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
