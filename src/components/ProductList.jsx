import React from 'react';
// TRY THIS PATH FIRST (if it's in the src folder)
import { products } from '../data/products'; 
import ProductCard from './ProductCard';

export default function ProductList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6">
      {/* The optional chaining (?.) and length check prevents the 'blank screen' crash */}
      {products && products.length > 0 ? (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <div className="col-span-full text-center py-10 text-gray-500">
          No watches found in the vault.
        </div>
      )}
    </div>
  );
}