import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Vault from './pages/Vault';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import ProductDetail from './pages/ProductDetail';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <CartProvider>
      <Router>
        <div className="flex min-h-screen font-sans selection:bg-amber-500 selection:text-slate-900">
          
          {/* Sidebar - Controlled by sidebarOpen state */}
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            
            {/* Navbar - Passes sidebarOpen to adjust margin-left */}
            <Navbar sidebarOpen={sidebarOpen} />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home sidebarOpen={sidebarOpen} />} />
                <Route path="/dashboard" element={<Dashboard sidebarOpen={sidebarOpen} />} />
                <Route path="/vault" element={<Vault sidebarOpen={sidebarOpen} />} />
                <Route path="/orders" element={<Orders sidebarOpen={sidebarOpen} />} />
                <Route path="/admin" element={<Admin sidebarOpen={sidebarOpen} />} />
                <Route path="/product/:id" element={<ProductDetail sidebarOpen={sidebarOpen} />} />
              </Routes>
            </main>

            <Footer sidebarOpen={sidebarOpen} />
          </div>
          
          {/* Container for the CheckoutModal Portal */}
          <div id="modal-root"></div>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;