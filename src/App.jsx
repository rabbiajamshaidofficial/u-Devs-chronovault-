import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 ml-20 p-4 md:p-10 transition-all">
          <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-3 gap-10">
            <div className="xl:col-span-2">
              <header className="mb-10">
                <h1 className="text-5xl font-black text-slate-900 tracking-tighter">THE VAULT</h1>
                <p className="text-slate-500 mt-2">Premium Timepieces for U Devs Collection</p>
              </header>
              <ProductList />
            </div>
            <div className="space-y-8">
              <Cart />
              <Checkout />
            </div>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}

export default App;