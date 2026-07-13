interface BudgetFormProps {
  onSubmit?: (data: Record<string, string>) => void;
}

const categoryOptions = [
  'Papelaria Corporativa',
  'Materiais Promocionais',
  'Comunicação Visual',
  'Adesivos e Rótulos',
  'Eventos e Personalizados',
  'Eleições 2026',
];

const materialOptions = [
  'Couché 90g',
  'Couché 150g',
  'Couché 250g',
  'Couché 300g',
  'Offset 75g',
  'Offset 90g',
  'Offset 120g',
  'Supremo 250g',
  'Supremo 300g',
  'Triplex 250g',
  'Triplex 300g',
  'Vinil adesivo',
  'Lona',
  'Tecido',
  'Outro',
];

const finishOptions = [
  'Sem acabamento',
  'Laminação fosca',
  'Laminação brilho',
  'Verniz UV total',
  'Verniz UV localizado',
  'Hot stamping',
  'Refile',
  'Vinco e dobra',
  'Corte especial',
  'Outro',
];

export default function BudgetForm({ onSubmit }: BudgetFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });
    onSubmit?.(data);
    alert('Orçamento enviado com sucesso! Em breve entraremos em contato.');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Nome *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm"
            placeholder="Seu nome completo"
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
            Empresa
          </label>
          <input
            type="text"
            id="company"
            name="company"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm"
            placeholder="Nome da empresa"
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-2">
            WhatsApp *
          </label>
          <input
            type="tel"
            id="whatsapp"
            name="whatsapp"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm"
            placeholder="(00) 00000-0000"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            E-mail *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm"
            placeholder="seu@email.com"
          />
        </div>

        <div>
          <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-2">
            Produto *
          </label>
          <input
            type="text"
            id="product"
            name="product"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm"
            placeholder="Ex: Cartão de visita, Flyer, Banner..."
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Categoria
          </label>
          <select
            id="category"
            name="category"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm bg-white"
          >
            <option value="">Selecione a categoria</option>
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
            Quantidade *
          </label>
          <input
            type="text"
            id="quantity"
            name="quantity"
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm"
            placeholder="Ex: 1000, 5000..."
          />
        </div>

        <div>
          <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-2">
            Medidas
          </label>
          <input
            type="text"
            id="size"
            name="size"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm"
            placeholder="Ex: 9x5cm, A4, 1x0.5m..."
          />
        </div>

        <div>
          <label htmlFor="material" className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de material
          </label>
          <select
            id="material"
            name="material"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm bg-white"
          >
            <option value="">Selecione o material</option>
            {materialOptions.map((mat) => (
              <option key={mat} value={mat}>{mat}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="finish" className="block text-sm font-medium text-gray-700 mb-2">
            Acabamento
          </label>
          <select
            id="finish"
            name="finish"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm bg-white"
          >
            <option value="">Selecione o acabamento</option>
            {finishOptions.map((fin) => (
              <option key={fin} value={fin}>{fin}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="deadline" className="block text-sm font-medium text-gray-700 mb-2">
            Prazo desejado
          </label>
          <input
            type="text"
            id="deadline"
            name="deadline"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm"
            placeholder="Ex: 5 dias úteis, urgente..."
          />
        </div>

        <div>
          <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-2">
            Upload de arte ou logotipo
          </label>
          <div className="w-full px-4 py-3 rounded-lg border border-dashed border-gray-300 bg-gray-50 text-center cursor-pointer hover:border-cmyk-cyan transition-colors">
            <input
              type="file"
              id="file"
              name="file"
              className="hidden"
              accept=".pdf,.ai,.psd,.png,.jpg,.jpeg,.svg,.cdr"
            />
            <label htmlFor="file" className="cursor-pointer text-sm text-gray-500">
              <span className="text-cmyk-cyan font-medium">Clique para enviar</span>
              {' '}ou arraste o arquivo aqui
              <br />
              <span className="text-xs text-gray-400">PDF, AI, PSD, PNG, JPG, SVG, CDR</span>
            </label>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
          Observações
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-cmyk-cyan focus:ring-1 focus:ring-cmyk-cyan outline-none transition-colors text-sm resize-none"
          placeholder="Descreva detalhes do seu pedido, especificações, referências..."
        />
      </div>

      <p className="text-xs text-gray-400">
        Você pode enviar sua arte pronta ou apenas sua ideia. Nossa equipe ajuda você!
      </p>

      <button
        type="submit"
        className="w-full sm:w-auto px-10 py-4 text-sm font-semibold text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-all duration-300 hover:shadow-lg"
      >
        Enviar solicitação
      </button>
    </form>
  );
}
