import { useEffect } from 'react';
import { Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import BudgetForm from '../components/BudgetForm';

export default function Budget() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gray-950 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Solicitar Orçamento
          </h1>
          <p className="text-lg text-gray-300">
            Preencha o formulário e receba seu orçamento.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form - Left */}
            <div className="lg:col-span-2">
              <BudgetForm />
            </div>

            {/* Sidebar - Right */}
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Informações de Contato
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-cmyk-cyan mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-sm font-medium text-gray-700">
                        WhatsApp
                      </span>
                      <span className="text-gray-600 text-sm">
                        (00) 00000-0000
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-cmyk-cyan mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-sm font-medium text-gray-700">
                        E-mail
                      </span>
                      <span className="text-gray-600 text-sm">
                        contato@dataimpressos.com.br
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-cmyk-cyan mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-sm font-medium text-gray-700">
                        Telefone
                      </span>
                      <span className="text-gray-600 text-sm">
                        (00) 0000-0000
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Working Hours */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cmyk-cyan" />
                  Horário de Atendimento
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex justify-between">
                    <span>Segunda a Sexta</span>
                    <span className="font-medium text-gray-800">
                      8h às 18h
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sábado</span>
                    <span className="font-medium text-gray-800">
                      8h às 12h
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>Domingo</span>
                    <span className="font-medium text-gray-800">Fechado</span>
                  </li>
                </ul>
              </div>

              {/* Note */}
              <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-6">
                <p className="text-sm text-cyan-800 leading-relaxed">
                  Você pode enviar sua arte pronta ou apenas sua ideia. Nossa
                  equipe ajuda você!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
