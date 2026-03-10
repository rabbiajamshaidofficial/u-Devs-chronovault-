import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // 1. STATE INITIALIZATION
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null); 

  // Load Orders from LocalStorage
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Load Wishlist from LocalStorage
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. EXPANDED PRODUCT LIST (To fill your Home Grid)
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "CHRONOS ONE", price: 12500, category: "ULTRA-LUXURY", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800" },
      { id: 2, name: "AETHER VOID", price: 8900, category: "MINIMALIST", image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800" },
      { id: 3, name: "NEBULA DARK", price: 15400, category: "ASTRONOMICAL", image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800" },
      { id: 4, name: "PHANTOM GOLD", price: 32000, category: "PRESTIGE", image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800" },
      { id: 5, name: "OCEANIC DEPTH", price: 6400, category: "DIVER", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800" },
      { id: 6, name: "ONYX STEALTH", price: 11000, category: "TACTICAL", image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&q=80&w=800" }
    ];
  });

  // 3. PERSISTENCE EFFECTS
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);


  // 4. AUTHENTICATION (Updated for professional login card)
  const login = (userData) => {
    setUser(userData); // userData now contains name, email, and role
  };
  
  const logout = () => setUser(null);


  // 5. CART ACTIONS
  const addToCart = (product) => {
    setCart((prev) => [...prev, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((acc, item) => acc + (Number(item.price) || 0), 0);


  // 6. ORDER ACTIONS
  const placeOrder = (orderData) => {
    const newOrder = { 
      ...orderData, 
      id: Date.now() + Math.random(), 
      date: new Date().toLocaleString() 
    };

    setOrders(prev => {
      const updated = [newOrder, ...prev];
      return updated;
    });
  };

  const deleteOrder = (orderId) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
  };


  // 7. WISHLIST / VAULT LOGIC
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const isExist = prev.find(item => item.id === product.id);
      if (isExist) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };


  // 8. ADMIN ACTIONS
  const addProduct = (newWatch) => {
    setProducts(prev => [...prev, { ...newWatch, id: Date.now() }]);
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };


  // 9. CONTEXT EXPORT
  return (
    <CartContext.Provider value={{ 
      cart, 
      cartTotal, 
      orders, 
      products, 
      wishlist, 
      isDarkMode, 
      user,
      sidebarOpen,
      setIsDarkMode,
      setSidebarOpen,
      addToCart, 
      removeFromCart, 
      clearCart, 
      placeOrder,
      deleteOrder,
      toggleWishlist,
      addProduct,
      deleteProduct,
      login,
      logout
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};