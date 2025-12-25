
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppRoute, Product, CartItem, User, Order, LoginLog, AppSettings, OrderStatus } from './types';
import { INITIAL_PRODUCTS } from './constants';
import Home from './pages/Home';
import Discover from './pages/Discover';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import PaymentGateway from './pages/PaymentGateway';
import AdminDashboard from './pages/AdminDashboard';
import AdminSettings from './pages/AdminSettings';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import GlobalHeader from './components/GlobalHeader';

const ProtectedRoute: React.FC<{ user: User | null; children: React.ReactNode }> = ({ user, children }) => {
  if (!user) return <Navigate to={AppRoute.LOGIN} replace />;
  if (user.isBlocked) return <div className="min-h-screen bg-black flex items-center justify-center p-10"><div className="text-center text-red-500 font-black uppercase italic tracking-[0.5em]">OPERATOR BLOCKED: ACCESS REVOKED</div></div>;
  return <>{children}</>;
};

const AdminRoute: React.FC<{ user: User | null; children: React.ReactNode }> = ({ user, children }) => {
  if (!user || user.role !== 'admin') return <Navigate to={AppRoute.HOME} replace />;
  return <>{children}</>;
};

const PublicRoute: React.FC<{ user: User | null; children: React.ReactNode }> = ({ user, children }) => {
  if (user) return <Navigate to={AppRoute.HOME} replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('qick_auth_session');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('qick_repository');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('qick_active_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('qick_settlements');
    return saved ? JSON.parse(saved) : [];
  });

  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('qick_operators');
    return saved ? JSON.parse(saved) : [];
  });

  const [loginLogs, setLoginLogs] = useState<LoginLog[]>(() => {
    const saved = localStorage.getItem('qick_activity_logs');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('qick_global_config');
    return saved ? JSON.parse(saved) : {
      maintenanceMode: false,
      globalDiscount: 0,
      supportEmail: 'support@qick.systems',
      terminalName: 'QICK-GATE v3.0',
      allowReviews: true,
      accentColor: '#84cc16',
      categories: [
        { id: '1', name: 'Software', slug: 'software' },
        { id: '2', name: 'Security', slug: 'security' },
        { id: '3', name: 'Enterprise', slug: 'enterprise' }
      ],
      banners: [
        { id: '1', imageUrl: 'https://images.unsplash.com/photo-1550745679-3283f5c9e29a?auto=format&fit=crop&w=1200&q=80', title: 'Algorithm Revolution', subtitle: 'NEW DROP', isActive: true }
      ]
    };
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    if (user) localStorage.setItem('qick_auth_session', JSON.stringify(user));
    else localStorage.removeItem('qick_auth_session');
  }, [user]);

  useEffect(() => localStorage.setItem('qick_repository', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('qick_active_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('qick_settlements', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('qick_operators', JSON.stringify(registeredUsers)), [registeredUsers]);
  useEffect(() => localStorage.setItem('qick_activity_logs', JSON.stringify(loginLogs)), [loginLogs]);
  useEffect(() => localStorage.setItem('qick_global_config', JSON.stringify(settings)), [settings]);

  const applyDiscount = (price: number) => price * (1 - settings.globalDiscount / 100);

  const handleLogin = (loggedUser: User) => {
    if (loggedUser.isBlocked) {
      alert("TERMINAL ACCESS REVOKED: YOUR ACCOUNT IS BLOCKED.");
      return;
    }
    setUser(loggedUser);
    setLoginLogs(prev => [{ id: `LOG-${Date.now()}`, email: loggedUser.email, timestamp: Date.now(), status: 'SUCCESS' as 'SUCCESS', node: 'WEB_TERMINAL' }, ...prev].slice(0, 50));
    setRegisteredUsers(prev => prev.map(u => u.email === loggedUser.email ? { ...u, lastLogin: Date.now() } : u));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const toggleUserBlock = (userId: string) => {
    setRegisteredUsers(prev => prev.map(u => u.id === userId ? { ...u, isBlocked: !u.isBlocked } : u));
    if (user && user.id === userId) handleLogout();
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('qick_auth_session');
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      if (prev.find(i => i.id === product.id)) return prev;
      return [...prev, { ...product, price: applyDiscount(product.price), quantity: 1 }];
    });
  };

  const placeOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status' | 'isDigital'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Date.now()}`,
      createdAt: Date.now(),
      status: 'pending',
      isDigital: true
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    return newOrder.id;
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).map(p => ({ ...p, price: applyDiscount(p.price) }));

  if (settings.maintenanceMode && user?.role !== 'admin') {
    return (
      <div className="fixed inset-0 bg-black z-[999] flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-lime-400 rounded-3xl mb-8 flex items-center justify-center text-black font-black italic text-4xl shadow-[0_0_50px_rgba(132,204,22,0.5)]">Q</div>
        <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-4">Node Maintenance</h1>
        <p className="text-zinc-600 font-black uppercase tracking-[0.4em] text-xs">Terminal offline for calibration</p>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar user={user} cartCount={cart.length} onLogout={handleLogout} />
        <GlobalHeader 
          searchTerm={searchTerm} setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
          categories={['All', ...settings.categories.map(c => c.name)]} cartCount={cart.length}
        />
        <main className="flex-grow container mx-auto">
          <Routes>
            <Route path={AppRoute.HOME} element={<Home products={filteredProducts} addToCart={addToCart} />} />
            <Route path={AppRoute.DISCOVER} element={<Discover products={filteredProducts} />} />
            <Route path={AppRoute.PRODUCT} element={<ProductDetails products={filteredProducts} addToCart={addToCart} user={user} userOrders={orders.filter(o => o.userId === user?.id).map(o => o.id)} onAddReview={() => {}} />} />
            <Route path={AppRoute.LOGIN} element={<PublicRoute user={user}><Login onLogin={handleLogin} /></PublicRoute>} />
            <Route path={AppRoute.REGISTER} element={<PublicRoute user={user}><Register onRegister={u => { setRegisteredUsers(prev => [...prev, u]); handleLogin(u); }} /></PublicRoute>} />
            <Route path={AppRoute.PROFILE} element={<ProtectedRoute user={user}><Profile user={user} products={products} setProducts={setProducts} orders={orders.filter(o => o.userId === user?.id)} onLogout={handleLogout} /></ProtectedRoute>} />
            <Route path={AppRoute.CART} element={<Cart cart={cart} onRemove={id => setCart(prev => prev.filter(i => i.id !== id))} />} />
            <Route path={AppRoute.CHECKOUT} element={<ProtectedRoute user={user}><Checkout cart={cart} user={user} onPlaceOrder={placeOrder} /></ProtectedRoute>} />
            <Route path={AppRoute.PAYMENT} element={<PaymentGateway />} />
            <Route path={AppRoute.ADMIN} element={<AdminRoute user={user}><AdminDashboard products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} users={registeredUsers} loginLogs={loginLogs} settings={settings} setSettings={setSettings} updateOrderStatus={updateOrderStatus} toggleUserBlock={toggleUserBlock} /></AdminRoute>} />
            <Route path="/admin/settings" element={<AdminRoute user={user}><AdminSettings settings={settings} setSettings={setSettings} /></AdminRoute>} />
            <Route path="*" element={<Navigate to={AppRoute.HOME} replace />} />
          </Routes>
        </main>
        <BottomNav cartCount={cart.length} user={user} />
      </div>
    </HashRouter>
  );
};

export default App;
