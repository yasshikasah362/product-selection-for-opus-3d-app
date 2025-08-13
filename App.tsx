import React, { useState, useMemo } from 'react';
import { Product } from './types';
import { ALL_PRODUCTS } from './constants/products';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import SubmissionControls from './components/SubmissionControls';

function App() {
  const [products] = useState<Product[]>(ALL_PRODUCTS);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const selectedProducts = useMemo(() => {
    return products.filter(p => selectedIds.has(p.id));
  }, [products, selectedIds]);

  const handleSelect = (productId: number) => {
    setSelectedIds(prevIds => {
      const newIds = new Set(prevIds);
      if (newIds.has(productId)) {
        newIds.delete(productId);
      } else {
        newIds.add(productId);
      }
      return newIds;
    });
  };

  const handleSubmit = () => {
    if (selectedProducts.length === 0) return;

    const productNames = selectedProducts.map(p => p.name);
    const fileContent = "Your selected products:\n\n" + productNames.join('\n');
    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });

    // Create a link and trigger the download
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'selected_products.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);

    // Reset selection after submission
    setSelectedIds(new Set());
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
      <Header />
      <main className="container mx-auto px-4 pb-32">
        <ProductGrid products={products} selectedIds={selectedIds} onSelect={handleSelect} />
        <SubmissionControls
          selectedCount={selectedIds.size}
          onSubmit={handleSubmit}
        />
      </main>
    </div>
  );
}

export default App;