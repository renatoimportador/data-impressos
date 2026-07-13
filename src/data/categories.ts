export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  slug: string;
}

export const categories: Category[] = [
  {
    id: "papelaria-corporativa",
    name: "Papelaria Corporativa",
    description: "Cartões, envelopes, papéis timbrados e materiais empresariais.",
    icon: "Briefcase",
    slug: "papelaria-corporativa",
  },
  {
    id: "materiais-promocionais",
    name: "Materiais Promocionais",
    description: "Flyers, folders, catálogos e materiais para divulgação.",
    icon: "Megaphone",
    slug: "materiais-promocionais",
  },
  {
    id: "comunicacao-visual",
    name: "Comunicação Visual",
    description: "Banners, faixas, placas e sinalização para sua marca.",
    icon: "Monitor",
    slug: "comunicacao-visual",
  },
  {
    id: "adesivos-rotulos",
    name: "Adesivos e Rótulos",
    description: "Adesivos, etiquetas, rótulos e lacres personalizados.",
    icon: "Sticker",
    slug: "adesivos-rotulos",
  },
  {
    id: "eventos-personalizados",
    name: "Eventos Personalizados",
    description: "Convites, crachás, pulseiras e materiais para eventos.",
    icon: "PartyPopper",
    slug: "eventos-personalizados",
  },
  {
    id: "eleicoes-2026",
    name: "Eleições 2026",
    description: "Santinhos, bandeiras, adesivos e materiais de campanha.",
    icon: "Vote",
    slug: "eleicoes-2026",
  },
];
