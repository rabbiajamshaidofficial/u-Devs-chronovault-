import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function Checkout() {
  const [loading, setLoading] = useState(false);
  // State to manage input values
  const [formData, setFormData] = useState({
    fullName: '',
    email: ''
  });

  const handleOrder = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate a payment/server process
    setTimeout(() => {
      setLoading(true); // Ensures state reflects process
      alert("Order Placed Successfully at ChronoVault!");
      
      // RESET: Clear the inputs after processing
      setFormData({ fullName: '', email: '' });
      setLoading(false);
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleOrder} className="bg-white p-6 rounded-xl border mt-8 shadow-sm">
      <h2 className="text-2xl font-bold mb-6 text-slate-900">Checkout</h2>
      <div className="grid gap-4">
        <input 
          type="text" 
          name="fullName"
          placeholder="Full Name" 
          value={formData.fullName}
          onChange={handleChange}
          className="p-3 border rounded-lg w-full outline-none focus:ring-2 focus:ring-amber-400" 
          required 
        />
        <input 
          type="email" 
          name="email"
          placeholder="Email Address" 
          value={formData.email}
          onChange={handleChange}
          className="p-3 border rounded-lg w-full outline-none focus:ring-2 focus:ring-amber-400" 
          required 
        />
        
        <button 
          type="submit" 
          disabled={loading}
          className="bg-slate-900 text-white py-4 rounded-lg font-bold hover:bg-black transition-all flex items-center justify-center gap-2 disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              PROCESSING...
            </>
          ) : (
            "COMPLETE PURCHASE"
          )}
        </button>
      </div>
    </form>
  );
}