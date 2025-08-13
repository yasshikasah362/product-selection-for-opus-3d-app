import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onSelect: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isSelected, onSelect }) => {
  const cardClasses = `
    group rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl cursor-pointer 
    transition-all duration-300 ease-in-out transform hover:-translate-y-1 border-4
    ${isSelected ? 'border-indigo-500' : 'border-transparent'}
  `;

  return (
    <div className={cardClasses} onClick={onSelect}>
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {isSelected && (
          <div className="absolute top-2 right-2 bg-indigo-500 text-white rounded-full h-6 w-6 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold text-slate-800 truncate" title={product.name}>
          {product.name}
        </h3>
      </div>
    </div>
  );
};

export default ProductCard;
