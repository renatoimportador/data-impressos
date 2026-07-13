import { Link } from 'react-router-dom';

interface HeroSectionProps {
  tag?: string;
  title: string;
  subtitle: string;
  primaryButton: { text: string; to: string };
  secondaryButton?: { text: string; to: string };
  image?: string;
}

export default function HeroSection({
  tag,
  title,
  subtitle,
  primaryButton,
  secondaryButton,
  image,
}: HeroSectionProps) {
  return (
    <section className="relative bg-gray-950 text-white overflow-hidden min-h-[90vh] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-cmyk-cyan blur-3xl" />
        <div className="absolute bottom-20 right-40 w-72 h-72 rounded-full bg-cmyk-magenta blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8 animate-fade-in-up">
            {tag && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
                <span className="w-2 h-2 rounded-full bg-cmyk-magenta animate-pulse" />
                <span className="text-sm font-medium text-gray-300">{tag}</span>
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              {title}
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 max-w-lg leading-relaxed">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to={primaryButton.to}
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-gray-900 bg-white rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
              >
                {primaryButton.text}
              </Link>
              {secondaryButton && (
                <Link
                  to={secondaryButton.to}
                  className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-white border border-white/20 rounded-lg hover:bg-white/10 transition-all duration-300"
                >
                  {secondaryButton.text}
                </Link>
              )}
            </div>
          </div>

          <div className="relative animate-slide-in-right hidden lg:block">
            {image ? (
              <img
                src={image}
                alt="Materiais gráficos"
                className="w-full rounded-2xl shadow-2xl"
              />
            ) : (
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full">
                  <div className="absolute top-8 left-8 w-32 h-44 bg-white/5 rounded-lg transform -rotate-6 border border-white/10" />
                  <div className="absolute top-12 left-16 w-32 h-44 bg-white/10 rounded-lg transform rotate-3 border border-white/10" />
                  <div className="absolute bottom-12 right-12 w-40 h-28 bg-white/5 rounded-lg transform rotate-2 border border-white/10" />
                  <div className="absolute bottom-8 right-8 w-24 h-24 rounded-full bg-cmyk-cyan/10 border border-cmyk-cyan/20" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <p className="text-gray-500 text-sm font-medium">Imagem da campanha</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
