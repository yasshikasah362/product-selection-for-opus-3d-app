import React from 'react';
import { Product } from '../types';

interface SummaryViewProps {
  summaryText: string;
  selectedProducts: Product[];
  onReset: () => void;
}

const SummaryView: React.FC<SummaryViewProps> = ({ summaryText, selectedProducts, onReset }) => {
  return (
    <div className="max-w-4xl mx-auto py-8 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Your Curation Analysis</h2>
        <div className="prose prose-lg prose-indigo max-w-none text-slate-700 bg-slate-50 p-6 rounded-lg">
          {summaryText.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Your Selections ({selectedProducts.length})</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {selectedProducts.map(product => (
            <div key={product.id} className="flex items-center space-x-3 bg-slate-100 p-2 rounded-lg">
              <img src={product.imageUrl} alt={product.name} className="w-12 h-12 rounded-md object-cover" />
              <span className="text-sm font-medium text-slate-800">{product.name}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={onReset}
            className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:-translate-y-0.5"
          >
            Start a New Curation
          </button>
        </div>
      </div>
    </div>
  );
};

export default SummaryView;
