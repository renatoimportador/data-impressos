import { Link } from 'react-router-dom';

interface SeasonalBannerProps {
  tag: string;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonTo: string;
  benefits: Array<{ icon: React.ReactNode; text: string }>;
}

export default function SeasonalBanner({
  tag,
  title,
  subtitle,
  buttonText,
  buttonTo,
  benefits,
}: SeasonalBannerProps) {
  return (
    <section className="relative bg-gray-950 text-white overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cmyk-magenta/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cmyk-cyan/30 to-transparent" />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-cmyk-magenta/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-cmyk-cyan/5 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cmyk-magenta/10 border border-cmyk-magenta/20">
            <span className="w-2 h-2 rounded-full bg-cmyk-magenta" />
            <span className="text-sm font-medium text-cmyk-magenta">{tag}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            {title}
          </h2>

          <p className="text-lg text-gray-400">{subtitle}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex flex-col items-center gap-3 p-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cmyk-cyan">
                  {benefit.icon}
                </div>
                <span className="text-sm font-medium text-gray-300">{benefit.text}</span>
              </div>
            ))}
          </div>

          <div className="pt-6">
            <Link
              to={buttonTo}
              className="inline-flex items-center px-8 py-4 text-sm font-semibold text-gray-900 bg-white rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
            >
              {buttonText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
