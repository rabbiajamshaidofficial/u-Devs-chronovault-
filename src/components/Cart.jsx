import { useCart } from '../context/CartContext';
import { Trash2, Minus, Plus } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) return <div className="p-10 text-center text-gray-500">Your vault is empty.</div>;

  return (
    <div className="bg-gray-50 p-6 rounded-xl border">
      <h2 className="text-2xl font-bold mb-6">Your Selection</h2>
      {cart.map(item => (
        <div key={item.id} className="flex items-center gap-4 mb-4 bg-white p-4 rounded-lg shadow-sm">
          <img src={item.image} className="w-16 h-16 object-cover rounded" />
          <div className="flex-1">
            <h4 className="font-bold">{item.name}</h4>
            <p className="text-sm text-gray-500">${item.price}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 border rounded"><Minus size={16}/></button>
            <span className="w-8 text-center">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 border rounded"><Plus size={16}/></button>
          </div>
          <button onClick={() => removeFromCart(item.id)} className="text-red-500"><Trash2 size={20}/></button>
        </div>
      ))}
      <div className="mt-6 border-t pt-4 text-right font-bold text-xl">Total: ${cartTotal}</div>
    </div>
  );
}