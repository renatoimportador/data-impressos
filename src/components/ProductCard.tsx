import React from 'react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
  onRequestQuote?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  description,
  image,
  onRequestQuote,
}) => {
  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100">
      <div className="overflow-hidden aspect-[4/3]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-2">
          {description}
        </p>
        <Link
          to="/orcamento"
          onClick={onRequestQuote}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-cmyk-key rounded-lg hover:bg-gray-800 transition-colors duration-300"
        >
          Solicitar orçamento
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
