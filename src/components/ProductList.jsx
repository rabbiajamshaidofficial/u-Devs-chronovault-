import ProductCard from './ProductCard';
import { products } from '../data/products';

export default function ProductList() {
  return (
    <div className="w-full max-w-[1400px] mx-auto">
      <header className="mb-12">
        <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">The Vault</h1>
        <p className="text-slate-400 font-medium mt-2">Discover the finest timepieces in our collection.</p>
      </header>

      {/* FIXED GRID: auto-fill with a minimum width prevents the shrinking/jumping effect */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map(product => (
          <div key={product.id} className="flex justify-center">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}