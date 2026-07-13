import React from 'react';
import { Link } from 'react-router-dom';

interface CategoryCardProps {
  name: string;
  description: string;
  icon: React.ReactNode;
  slug: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  name,
  description,
  icon,
  slug,
}) => {
  return (
    <div className="group relative bg-white rounded-xl border border-gray-200 p-8 transition-all duration-300 hover:shadow-lg hover:border-transparent">
      {/* Gradient border on hover — rendered via a pseudo-like wrapper */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-r from-cmyk-cyan via-cmyk-magenta to-cmyk-yellow p-[2px]">
        <div className="w-full h-full bg-white rounded-[10px]" />
      </div>

      <div className="relative z-10">
        <div className="text-cmyk-cyan mb-5">{icon}</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          {description}
        </p>
        <Link
          to={`/produtos/${slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-cmyk-key hover:text-cmyk-cyan transition-colors duration-300"
        >
          Ver produtos
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default CategoryCard;
