import React from 'react';
import { Link } from 'react-router-dom';

interface CTASectionProps {
  title: string;
  primaryButton: { text: string; to: string };
  secondaryButton?: { text: string; to: string };
  dark?: boolean;
}

const CTASection: React.FC<CTASectionProps> = ({
  title,
  primaryButton,
  secondaryButton,
  dark = false,
}) => {
  return (
    <section
      className={`w-full py-20 px-6 ${
        dark ? 'bg-cmyk-key' : 'bg-gray-50'
      }`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`text-2xl md:text-3xl font-bold mb-8 ${
            dark ? 'text-white' : 'text-gray-900'
          }`}
        >
          {title}
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to={primaryButton.to}
            className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-white bg-cmyk-cyan rounded-lg hover:brightness-110 transition-all duration-300 min-w-[200px]"
          >
            {primaryButton.text}
          </Link>
          {secondaryButton && (
            <Link
              to={secondaryButton.to}
              className={`inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold rounded-lg border-2 transition-all duration-300 min-w-[200px] ${
                dark
                  ? 'text-white border-white/30 hover:border-white hover:bg-white/10'
                  : 'text-gray-900 border-gray-300 hover:border-gray-900 hover:bg-gray-900 hover:text-white'
              }`}
            >
              {secondaryButton.text}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
