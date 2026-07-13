import React, { useState } from 'react';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

interface PortfolioGridProps {
  items: PortfolioItem[];
  filters: string[];
}

const PortfolioGrid: React.FC<PortfolioGridProps> = ({ items, filters }) => {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const allFilters = ['Todos', ...filters];

  const filteredItems =
    activeFilter === 'Todos'
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <div>
      {/* Filter buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {allFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
              activeFilter === filter
                ? 'bg-cmyk-key text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-cmyk-key/80 flex flex-col items-center justify-center text-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h3 className="text-white text-lg font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed max-w-[280px]">
                {item.description}
              </p>
              <span className="mt-4 inline-block px-3 py-1 text-xs font-medium text-cmyk-cyan border border-cmyk-cyan/40 rounded-full">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <p className="text-center text-gray-400 py-16 text-sm">
          Nenhum item encontrado para esta categoria.
        </p>
      )}
    </div>
  );
};

export default PortfolioGrid;
