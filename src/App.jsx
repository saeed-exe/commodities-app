import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  LogOut, 
  Moon, 
  Sun, 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  AlertTriangle, 
  TrendingUp,
  DollarSign,
  Box,
  Menu,
  X,
  UserCheck,
  Lock
} from 'lucide-react';


const INITIAL_PRODUCTS = [
  { id: 1, name: "Industrial Steel A1", category: "Metals", stock: 450, price: 120.50, status: "In Stock" },
  { id: 2, name: "Copper Wire Spool", category: "Electronics", stock: 20, price: 45.00, status: "Low Stock" },
  { id: 3, name: "Hydraulic Fluid (50L)", category: "Fluids", stock: 100, price: 200.00, status: "In Stock" },
  { id: 4, name: "Safety Helmets (Y)", category: "Safety", stock: 0, price: 15.00, status: "Out of Stock" },
  { id: 5, name: "Lumber Pine 2x4", category: "Raw Materials", stock: 1200, price: 8.50, status: "In Stock" },
];

const ROLES = {
  MANAGER: 'MANAGER',
  KEEPER: 'STORE_KEEPER'
};

const USERS = [
  { email: 'manager@test.com', password: '123', role: ROLES.MANAGER, name: 'Alice Manager' },
  { email: 'keeper@test.com', password: '123', role: ROLES.KEEPER, name: 'Bob Keeper' }
];


const Button = ({ children, variant = 'primary', onClick, className = '', icon: Icon, disabled }) => {
  const baseStyle = "flex items-center justify-center px-4 py-2 rounded-lg transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500 disabled:bg-indigo-300",
    secondary: "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    ghost: "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={18} className="mr-2" />}
      {children}
    </button>
  );
};

const StatCard = ({ title, value, icon: Icon, color, subtext }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
      <div className={`p-3 rounded-full ${color} bg-opacity-10 dark:bg-opacity-20`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
    </div>
    <div className="flex flex-col">
      <span className="text-3xl font-bold text-gray-900 dark:text-white">{value}</span>
      {subtext && <span className="text-xs text-gray-500 mt-1">{subtext}</span>}
    </div>
  </div>
);

const Login = ({ onLogin, error }) => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 transition-colors duration-300">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
        <div className="text-center mb-8">
          <div className="bg-indigo-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 text-white">
            <Package size={24} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome Back</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Sign in to manage commodities</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-lg flex items-center text-sm">
            <AlertTriangle size={16} className="mr-2" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="name@company.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          <Button 
            variant="primary" 
            className="w-full py-3" 
            disabled={isLoading}
            onClick={() => {}}
          >
            {isLoading ? 'Authenticating...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase mb-2">Demo Credentials</h4>
          <div className="text-sm text-gray-600 dark:text-gray-400 flex justify-between">
            <span>Manager: manager@test.com / 123</span>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 flex justify-between mt-1">
            <span>Keeper: keeper@test.com / 123</span>
          </div>
        </div>
      </div>
    </div>
  );
};


export default function App() {
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState('');
  
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [currentView, setCurrentView] = useState('DASHBOARD'); // DASHBOARD | PRODUCTS | FORM
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);


  const handleLogin = (email, password) => {
    const foundUser = USERS.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      setCurrentView(foundUser.role === ROLES.MANAGER ? 'DASHBOARD' : 'PRODUCTS');
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Please try again.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('DASHBOARD');
    setEditingProduct(null);
  };

  const handleSaveProduct = (product) => {
    if (product.id) {
      setProducts(prev => prev.map(p => p.id === product.id ? product : p));
    } else {
      const newProduct = { ...product, id: Date.now(), status: product.stock > 0 ? 'In Stock' : 'Out of Stock' };
      setProducts(prev => [newProduct, ...prev]);
    }
    setCurrentView('PRODUCTS');
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this commodity?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const navigateTo = (view) => {
    if (view === 'DASHBOARD' && user?.role !== ROLES.MANAGER) {
      alert("Access Denied: Only Managers can view the Dashboard.");
      return;
    }
    setCurrentView(view);
    setIsSidebarOpen(false); 
  };


  const SidebarItem = ({ view, icon: Icon, label, restrictedTo }) => {
    if (restrictedTo && user?.role !== restrictedTo) return null;
    
    const isActive = currentView === view;
    return (
      <button
        onClick={() => navigateTo(view)}
        className={`w-full flex items-center px-4 py-3 mb-1 rounded-lg transition-colors ${
          isActive 
            ? 'bg-indigo-600 text-white' 
            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        <Icon size={20} className="mr-3" />
        <span className="font-medium">{label}</span>
      </button>
    );
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);


  const renderContent = () => {
    switch (currentView) {
      case 'DASHBOARD':
        if (user.role !== ROLES.MANAGER) return (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <Lock size={48} className="mb-4 text-red-500"/>
                <h2 className="text-xl font-bold">Access Restricted</h2>
                <p>You do not have permission to view this page.</p>
            </div>
        );

        const totalValue = products.reduce((acc, curr) => acc + (curr.price * curr.stock), 0);
        const lowStockCount = products.filter(p => p.stock < 30).length;
        const totalItems = products.reduce((acc, curr) => acc + curr.stock, 0);

        return (
          <div className="animate-fade-in">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Operations Dashboard</h1>
              <p className="text-gray-500 dark:text-gray-400">Real-time insights for {new Date().toLocaleDateString()}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard 
                title="Total Valuation" 
                value={`$${totalValue.toLocaleString()}`} 
                icon={DollarSign} 
                color="bg-green-500" 
                subtext="+12% from last month"
              />
              <StatCard 
                title="Low Stock Alerts" 
                value={lowStockCount} 
                icon={AlertTriangle} 
                color="bg-red-500" 
                subtext="Items require re-ordering"
              />
              <StatCard 
                title="Inventory Volume" 
                value={totalItems} 
                icon={Box} 
                color="bg-blue-500" 
                subtext="Units across all categories"
              />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Activity Log</h3>
                <div className="space-y-4">
                    {[1,2,3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                            <div className="flex items-center">
                                <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
                                <span className="text-sm text-gray-600 dark:text-gray-300">Stock update for <strong>Industrial Steel</strong></span>
                            </div>
                            <span className="text-xs text-gray-400">2 hours ago</span>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        );

      case 'PRODUCTS':
        return (
          <div className="animate-fade-in h-full flex flex-col">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Commodities Inventory</h1>
                <p className="text-gray-500 dark:text-gray-400">Manage product listings and stock levels</p>
              </div>
              <Button 
                onClick={() => { setEditingProduct({}); setCurrentView('FORM'); }} 
                icon={Plus}
              >
                Add Product
              </Button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex-grow">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product Name</th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Price</th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Stock</th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Status</th>
                      <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{product.name}</td>
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-900 dark:text-white text-right">${product.price.toFixed(2)}</td>
                        <td className="px-6 py-4 text-gray-900 dark:text-white text-right">{product.stock}</td>
                        <td className="px-6 py-4 text-center">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            product.stock < 10 
                              ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' 
                              : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                          }`}>
                            {product.stock < 10 ? 'Low Stock' : 'In Stock'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button 
                              onClick={() => { setEditingProduct(product); setCurrentView('FORM'); }}
                              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                            >
                              <Edit size={18} />
                            </button>
                            <button 
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'FORM':
        const isEdit = !!editingProduct?.id;
        return (
          <div className="max-w-2xl mx-auto animate-fade-in">
            <div className="flex items-center mb-6">
              <button onClick={() => setCurrentView('PRODUCTS')} className="mr-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                <X size={20} className="text-gray-500" />
              </button>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{isEdit ? 'Edit Commodity' : 'New Commodity'}</h1>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-8">
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleSaveProduct({
                  id: editingProduct?.id,
                  name: formData.get('name'),
                  category: formData.get('category'),
                  price: parseFloat(formData.get('price')),
                  stock: parseInt(formData.get('stock')),
                });
              }} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Name</label>
                    <input name="name" defaultValue={editingProduct?.name} required className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                    <select name="category" defaultValue={editingProduct?.category || "Metals"} className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500">
                      <option>Metals</option>
                      <option>Electronics</option>
                      <option>Fluids</option>
                      <option>Safety</option>
                      <option>Raw Materials</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Stock Level</label>
                    <input type="number" name="stock" defaultValue={editingProduct?.stock} required min="0" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price per Unit ($)</label>
                    <input type="number" name="price" defaultValue={editingProduct?.price} required min="0" step="0.01" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>

                <div className="pt-4 flex justify-end space-x-3">
                  <Button type="button" variant="secondary" onClick={() => setCurrentView('PRODUCTS')}>Cancel</Button>
                  <Button type="submit" variant="primary">{isEdit ? 'Save Changes' : 'Create Product'}</Button>
                </div>
              </form>
            </div>
          </div>
        );
      default: return null;
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} error={authError} />;
  }

  return (
    <div className={`min-h-screen flex bg-gray-50 dark:bg-gray-900 transition-colors duration-300 font-sans text-gray-900 dark:text-gray-100`}>
      
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed md:static inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center justify-center border-b border-gray-100 dark:border-gray-700">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white mr-3">
              <Package size={18} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">CommoSys</span>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-4">Main Menu</div>
            <SidebarItem view="DASHBOARD" icon={LayoutDashboard} label="Dashboard" restrictedTo={ROLES.MANAGER} />
            <SidebarItem view="PRODUCTS" icon={Box} label="Inventory" />
          </nav>

          <div className="p-4 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 flex items-center justify-center mr-3">
                <UserCheck size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.role.replace('_', ' ').toLowerCase()}</p>
              </div>
            </div>
            <Button variant="secondary" className="w-full justify-start text-sm" onClick={handleLogout} icon={LogOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6">
          <button 
            className="md:hidden p-2 -ml-2 mr-2 text-gray-600 dark:text-gray-300"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
          
          <div className="hidden md:flex relative w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search commodities..." 
              className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 dark:bg-gray-700 border-transparent focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
            />
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6 md:p-8 relative">
           {renderContent()}
        </div>
      </main>
    </div>
  );
}