import { useState, useRef, useCallback } from "react";
import { Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  Users,
  DollarSign,
  Check,
  X,
  Plus,
  Edit3,
  Trash2,
  Search,
  Image as ImageIcon,
  Tag,
  TrendingUp,
  Upload,
  BarChart3,
  PieChart as PieChartIcon,
  Settings,
  Globe,
  Lock,
  Mail,
  Phone,
  MapPin,
  Link as LinkIcon,
  Home,
  RotateCcw,
  Save,
  Clock,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { useAuth } from "../context/AuthContext";
import { useAdminData } from "../hooks/useAdminData";
import { useAdminSettings } from "../hooks/useAdminSettings";

type AdminTab = "dashboard" | "products" | "categories" | "gallery" | "analytics" | "settings";
type SettingsSubTab = "profile" | "social" | "homepage" | "location" | "general";

const COLORS = ["#BFE8FF", "#111111", "#888888", "#F5F5F5", "#4ade80", "#f87171"];

export default function Admin() {
  const { isAuthenticated, isAdmin } = useAuth();
  const {
    products,
    categories,
    gallery,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    addGalleryImage,
    deleteGalleryImage,
    totalRevenue,
    totalOrders,
    pendingOrders,
    totalCustomers,
  } = useAdminData();
  const { settings, profile, updateSettings, updateProfile, resetSettings } = useAdminSettings();

  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [settingsSubTab, setSettingsSubTab] = useState<SettingsSubTab>("profile");
  const [searchQuery, setSearchQuery] = useState("");
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    originalPrice: "",
    description: "",
    category: "",
    sizes: "XS,S,M,L,XL,XXL",
    colors: "Sky Blue,White,Black",
    features: "Premium Cotton,Embroidered Logo,Oversized Fit,Unisex",
    inStock: true,
    images: [] as string[],
  });

  const [categoryForm, setCategoryForm] = useState({ name: "", slug: "" });

  const [profileForm, setProfileForm] = useState({
    name: profile.name,
    email: profile.email,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [settingsForm, setSettingsForm] = useState(settings);

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const handleImageUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, isGallery = false) => {
      const files = e.target.files;
      if (!files) return;
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const result = event.target?.result as string;
          if (isGallery) {
            addGalleryImage({
              id: `gal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              src: result,
              caption: file.name,
              uploadedAt: new Date().toISOString().split("T")[0],
            });
          } else {
            setProductForm((prev) => ({
              ...prev,
              images: [...prev.images, result],
            }));
          }
        };
        reader.readAsDataURL(file);
      });
    },
    [addGalleryImage]
  );

  const handleSaveProduct = () => {
    const newProduct = {
      id: editingProduct || `prod-${Date.now()}`,
      name: productForm.name,
      price: Number(productForm.price),
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : undefined,
      description: productForm.description,
      category: productForm.category,
      sizes: productForm.sizes.split(",").map((s) => s.trim()),
      colors: productForm.colors.split(",").map((c) => c.trim()),
      features: productForm.features.split(",").map((f) => f.trim()),
      inStock: productForm.inStock,
      images: productForm.images.length > 0 ? productForm.images : ["/images/product-front.jpg"],
      rating: 0,
      reviews: 0,
    };
    if (editingProduct) {
      updateProduct(editingProduct, newProduct);
    } else {
      addProduct(newProduct as any);
    }
    setShowProductForm(false);
    setEditingProduct(null);
    resetProductForm();
  };

  const resetProductForm = () => {
    setProductForm({
      name: "", price: "", originalPrice: "", description: "", category: categories[0]?.name || "",
      sizes: "XS,S,M,L,XL,XXL", colors: "Sky Blue,White,Black",
      features: "Premium Cotton,Embroidered Logo,Oversized Fit,Unisex", inStock: true, images: [],
    });
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product.id);
    setProductForm({
      name: product.name,
      price: String(product.price),
      originalPrice: product.originalPrice ? String(product.originalPrice) : "",
      description: product.description,
      category: product.category,
      sizes: product.sizes.join(","),
      colors: product.colors.join(","),
      features: product.features.join(","),
      inStock: product.inStock,
      images: product.images || [],
    });
    setShowProductForm(true);
  };

  const handleSaveCategory = () => {
    const newCategory = {
      id: editingCategory || `cat-${Date.now()}`,
      name: categoryForm.name,
      slug: categoryForm.slug || categoryForm.name.toLowerCase().replace(/\s+/g, "-"),
      productCount: 0,
    };
    if (editingCategory) {
      updateCategory(editingCategory, newCategory);
    } else {
      addCategory(newCategory);
    }
    setShowCategoryForm(false);
    setEditingCategory(null);
    setCategoryForm({ name: "", slug: "" });
  };

  const handleEditCategory = (cat: any) => {
    setEditingCategory(cat.id);
    setCategoryForm({ name: cat.name, slug: cat.slug });
    setShowCategoryForm(true);
  };

  const handleSaveProfile = () => {
    if (profileForm.newPassword && profileForm.newPassword !== profileForm.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    if (profileForm.currentPassword && profileForm.currentPassword !== profile.password) {
      alert("Current password is incorrect");
      return;
    }
    updateProfile({
      name: profileForm.name,
      email: profileForm.email,
      ...(profileForm.newPassword ? { password: profileForm.newPassword } : {}),
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
    setProfileForm((prev) => ({ ...prev, currentPassword: "", newPassword: "", confirmPassword: "" }));
  };

  const handleSaveSettings = () => {
    updateSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const revenueData = [
    { name: "Jan", revenue: 1200, orders: 15 },
    { name: "Feb", revenue: 1800, orders: 22 },
    { name: "Mar", revenue: 2400, orders: 30 },
    { name: "Apr", revenue: 2100, orders: 26 },
    { name: "May", revenue: 3200, orders: 40 },
    { name: "Jun", revenue: 2800, orders: 35 },
    { name: "Jul", revenue: 3450, orders: 42 },
  ];

  const categoryData = categories.map((c) => ({ name: c.name, value: c.productCount }));

  const tabs = [
    { id: "dashboard" as AdminTab, label: "Dashboard", icon: LayoutDashboard },
    { id: "products" as AdminTab, label: "Products", icon: Package },
    { id: "categories" as AdminTab, label: "Categories", icon: Tag },
    { id: "gallery" as AdminTab, label: "Gallery", icon: ImageIcon },
    { id: "analytics" as AdminTab, label: "Analytics", icon: BarChart3 },
    { id: "settings" as AdminTab, label: "Settings", icon: Settings },
  ];

  const settingsTabs = [
    { id: "profile" as SettingsSubTab, label: "Profile", icon: Lock },
    { id: "social" as SettingsSubTab, label: "Social Links", icon: Globe },
    { id: "homepage" as SettingsSubTab, label: "Home Page", icon: Home },
    { id: "location" as SettingsSubTab, label: "Location & Contact", icon: MapPin },
    { id: "general" as SettingsSubTab, label: "General", icon: Settings },
  ];

  return (
    <main className="pt-24 pb-16 min-h-screen bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-brand-black">Admin Dashboard</h1>
          <p className="text-gray-500">Manage your GLOBALE STORE</p>
        </motion.div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id ? "bg-brand-black text-white" : "bg-white text-brand-black hover:bg-gray-100"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* DASHBOARD */}
        {activeTab === "dashboard" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, change: "+12%", color: "bg-sky-blue/20 text-brand-black" },
                { label: "Total Orders", value: String(totalOrders), icon: Package, change: "+8%", color: "bg-green-100 text-green-700" },
                { label: "Pending Orders", value: String(pendingOrders), icon: Clock, change: "New", color: "bg-yellow-100 text-yellow-700" },
                { label: "Customers", value: String(totalCustomers), icon: Users, change: "+15%", color: "bg-purple-100 text-purple-700" },
              ].map((stat, i) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium bg-gray-100 px-2 py-1 rounded-full">{stat.change}</span>
                  </div>
                  <p className="text-2xl font-bold text-brand-black">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-semibold text-brand-black mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4" />Revenue Overview</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={revenueData}>
                    <defs><linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#BFE8FF" stopOpacity={0.8}/><stop offset="95%" stopColor="#BFE8FF" stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="name" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} /><Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#BFE8FF" fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-semibold text-brand-black mb-4 flex items-center gap-2"><PieChartIcon className="w-4 h-4" />Products by Category</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                      {categoryData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-3 justify-center mt-2">
                  {categoryData.map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-1 text-xs">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      {entry.name}: {entry.value}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* PRODUCTS */}
        {activeTab === "products" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-sky-blue focus:outline-none text-sm" />
              </div>
              <button onClick={() => { setEditingProduct(null); resetProductForm(); setShowProductForm(true); }} className="flex items-center gap-2 px-5 py-2.5 bg-brand-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
                <Plus className="w-4 h-4" />Add Product
              </button>
            </div>

            <AnimatePresence>
              {showProductForm && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="bg-white rounded-2xl p-6 overflow-hidden">
                  <h3 className="font-semibold text-brand-black mb-4">{editingProduct ? "Edit Product" : "Add New Product"}</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Name</label><input type="text" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Category</label><select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm bg-white">{categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}</select></div>
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Price ($)</label><input type="number" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Original Price ($)</label><input type="number" value={productForm.originalPrice} onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    <div className="sm:col-span-2"><label className="text-xs font-medium text-gray-600 mb-1 block">Description</label><textarea rows={3} value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm resize-none" /></div>
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Sizes (comma separated)</label><input type="text" value={productForm.sizes} onChange={(e) => setProductForm({ ...productForm, sizes: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Colors (comma separated)</label><input type="text" value={productForm.colors} onChange={(e) => setProductForm({ ...productForm, colors: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    <div className="sm:col-span-2"><label className="text-xs font-medium text-gray-600 mb-1 block">Features (comma separated)</label><input type="text" value={productForm.features} onChange={(e) => setProductForm({ ...productForm, features: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    <div className="sm:col-span-2"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={productForm.inStock} onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })} className="w-4 h-4 accent-brand-black" /><span className="text-sm text-gray-600">In Stock</span></label></div>
                    <div className="sm:col-span-2">
                      <label className="text-xs font-medium text-gray-600 mb-1 block">Product Images</label>
                      <div className="flex gap-3 flex-wrap">
                        {productForm.images.map((img, i) => (
                          <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
                            <img src={img} alt="" className="w-full h-full object-cover" />
                            <button onClick={() => setProductForm({ ...productForm, images: productForm.images.filter((_, idx) => idx !== i) })} className="absolute top-0.5 right-0.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs"><X className="w-3 h-3" /></button>
                          </div>
                        ))}
                        <button onClick={() => fileInputRef.current?.click()} className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-sky-blue transition-colors"><Upload className="w-5 h-5 text-gray-400" /></button>
                        <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={(e) => handleImageUpload(e)} className="hidden" />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button onClick={handleSaveProduct} className="px-6 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">{editingProduct ? "Update Product" : "Add Product"}</button>
                    <button onClick={() => { setShowProductForm(false); setEditingProduct(null); }} className="px-6 py-2.5 border border-gray-200 text-brand-black rounded-lg text-sm font-medium hover:bg-light-gray transition-colors">Cancel</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr className="border-b border-gray-100">
                    <th className="text-left text-xs font-medium text-gray-500 pb-3 px-6 pt-4">Product</th>
                    <th className="text-left text-xs font-medium text-gray-500 pb-3 px-6 pt-4">Category</th>
                    <th className="text-left text-xs font-medium text-gray-500 pb-3 px-6 pt-4">Price</th>
                    <th className="text-left text-xs font-medium text-gray-500 pb-3 px-6 pt-4">Stock</th>
                    <th className="text-left text-xs font-medium text-gray-500 pb-3 px-6 pt-4">Actions</th>
                  </tr></thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="border-b border-gray-50 hover:bg-light-gray transition-colors">
                        <td className="py-4 px-6"><div className="flex items-center gap-3"><img src={product.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" /><span className="text-sm font-medium">{product.name}</span></div></td>
                        <td className="py-4 px-6 text-sm">{product.category}</td>
                        <td className="py-4 px-6 text-sm">${product.price}{product.originalPrice && <span className="text-gray-400 line-through ml-1">${product.originalPrice}</span>}</td>
                        <td className="py-4 px-6"><span className={`px-2 py-1 rounded-full text-xs font-medium ${product.inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{product.inStock ? "In Stock" : "Out of Stock"}</span></td>
                        <td className="py-4 px-6"><div className="flex gap-2"><button onClick={() => handleEditProduct(product)} className="p-2 hover:bg-sky-blue/20 rounded-lg transition-colors"><Edit3 className="w-4 h-4 text-sky-blue" /></button><button onClick={() => deleteProduct(product.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4 text-red-400" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* CATEGORIES */}
        {activeTab === "categories" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between">
              <h3 className="text-lg font-semibold text-brand-black">Categories</h3>
              <button onClick={() => { setEditingCategory(null); setCategoryForm({ name: "", slug: "" }); setShowCategoryForm(true); }} className="flex items-center gap-2 px-5 py-2.5 bg-brand-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"><Plus className="w-4 h-4" />Add Category</button>
            </div>

            <AnimatePresence>
              {showCategoryForm && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="bg-white rounded-2xl p-6 overflow-hidden">
                  <h3 className="font-semibold text-brand-black mb-4">{editingCategory ? "Edit Category" : "Add New Category"}</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Name</label><input type="text" value={categoryForm.name} onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Slug</label><input type="text" value={categoryForm.slug} onChange={(e) => setCategoryForm({ ...categoryForm, slug: e.target.value })} placeholder="auto-generated if empty" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button onClick={handleSaveCategory} className="px-6 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">{editingCategory ? "Update" : "Add"}</button>
                    <button onClick={() => { setShowCategoryForm(false); setEditingCategory(null); }} className="px-6 py-2.5 border border-gray-200 text-brand-black rounded-lg text-sm font-medium hover:bg-light-gray transition-colors">Cancel</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 flex items-center justify-between">
                  <div><h4 className="font-semibold text-brand-black">{cat.name}</h4><p className="text-sm text-gray-500">{cat.productCount} products</p><p className="text-xs text-gray-400">/{cat.slug}</p></div>
                  <div className="flex gap-2"><button onClick={() => handleEditCategory(cat)} className="p-2 hover:bg-sky-blue/20 rounded-lg transition-colors"><Edit3 className="w-4 h-4 text-sky-blue" /></button><button onClick={() => deleteCategory(cat.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4 text-red-400" /></button></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* GALLERY */}
        {activeTab === "gallery" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-brand-black">Gallery Images</h3>
              <button onClick={() => galleryInputRef.current?.click()} className="flex items-center gap-2 px-5 py-2.5 bg-brand-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"><Upload className="w-4 h-4" />Upload Images</button>
              <input ref={galleryInputRef} type="file" accept="image/*" multiple onChange={(e) => handleImageUpload(e, true)} className="hidden" />
            </div>

            {gallery.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl"><ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" /><p className="text-gray-500">No images uploaded yet</p></div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {gallery.map((img) => (
                  <motion.div key={img.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="group relative bg-white rounded-2xl overflow-hidden">
                    <div className="aspect-square"><img src={img.src} alt={img.caption} className="w-full h-full object-cover" /></div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button onClick={() => deleteGalleryImage(img.id)} className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"><Trash2 className="w-5 h-5" /></button>
                    </div>
                    <div className="p-3"><p className="text-xs text-gray-500 truncate">{img.caption}</p><p className="text-xs text-gray-400">{img.uploadedAt}</p></div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* ANALYTICS */}
        {activeTab === "analytics" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6"><h3 className="font-semibold text-brand-black mb-4">Monthly Revenue</h3><ResponsiveContainer width="100%" height={300}><BarChart data={revenueData}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="name" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} /><Tooltip /><Bar dataKey="revenue" fill="#BFE8FF" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
              <div className="bg-white rounded-2xl p-6"><h3 className="font-semibold text-brand-black mb-4">Orders Trend</h3><ResponsiveContainer width="100%" height={300}><LineChart data={revenueData}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="name" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} /><Tooltip /><Line type="monotone" dataKey="orders" stroke="#111111" strokeWidth={2} dot={{ fill: "#111111" }} /></LineChart></ResponsiveContainer></div>
              <div className="bg-white rounded-2xl p-6"><h3 className="font-semibold text-brand-black mb-4">Products by Category</h3><ResponsiveContainer width="100%" height={300}><PieChart><Pie data={categoryData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>{categoryData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="flex flex-wrap gap-3 justify-center mt-2">{categoryData.map((entry, index) => (<div key={entry.name} className="flex items-center gap-1 text-xs"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />{entry.name}: {entry.value}</div>))}</div></div>
              <div className="bg-white rounded-2xl p-6"><h3 className="font-semibold text-brand-black mb-4">Performance Metrics</h3><div className="space-y-4">{[{ label: "Conversion Rate", value: "3.2%", target: "5%", progress: 64 },{ label: "Average Order Value", value: "$42.50", target: "$50", progress: 85 },{ label: "Customer Retention", value: "68%", target: "80%", progress: 85 },{ label: "Return Rate", value: "2.1%", target: "<5%", progress: 95 }].map((metric) => (<div key={metric.label}><div className="flex justify-between text-sm mb-1"><span className="text-gray-600">{metric.label}</span><span className="font-medium">{metric.value} <span className="text-gray-400">/ {metric.target}</span></span></div><div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-sky-blue rounded-full transition-all" style={{ width: `${metric.progress}%` }} /></div></div>))}</div></div>
            </div>
          </motion.div>
        )}

        {/* SETTINGS */}
        {activeTab === "settings" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {settingsTabs.map((tab) => (
                <button key={tab.id} onClick={() => setSettingsSubTab(tab.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${settingsSubTab === tab.id ? "bg-brand-black text-white" : "bg-white text-brand-black hover:bg-gray-100"}`}>
                  <tab.icon className="w-4 h-4" />{tab.label}
                </button>
              ))}
            </div>

            {settingsSubTab === "profile" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 max-w-xl">
                <h3 className="font-semibold text-brand-black mb-6 flex items-center gap-2"><Lock className="w-4 h-4" />Admin Profile</h3>
                <div className="space-y-4">
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Name</label><input type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="email" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div></div>
                  <div className="border-t border-gray-100 pt-4"><p className="text-sm font-medium text-brand-black mb-3">Change Password</p>
                    <div className="space-y-3">
                      <div><label className="text-xs font-medium text-gray-600 mb-1 block">Current Password</label><input type="password" value={profileForm.currentPassword} onChange={(e) => setProfileForm({ ...profileForm, currentPassword: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                      <div><label className="text-xs font-medium text-gray-600 mb-1 block">New Password</label><input type="password" value={profileForm.newPassword} onChange={(e) => setProfileForm({ ...profileForm, newPassword: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                      <div><label className="text-xs font-medium text-gray-600 mb-1 block">Confirm New Password</label><input type="password" value={profileForm.confirmPassword} onChange={(e) => setProfileForm({ ...profileForm, confirmPassword: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={handleSaveProfile} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${profileSaved ? "bg-green-500 text-white" : "bg-brand-black text-white hover:bg-gray-800"}`}>
                    {profileSaved ? <><Check className="w-4 h-4" />Saved!</> : <><Save className="w-4 h-4" />Save Profile</>}
                  </button>
                </div>
              </motion.div>
            )}

            {settingsSubTab === "social" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 max-w-xl">
                <h3 className="font-semibold text-brand-black mb-6 flex items-center gap-2"><Globe className="w-4 h-4" />Social Media Links</h3>
                <div className="space-y-4">
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Instagram URL</label><div className="relative"><LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="url" value={settingsForm.instagram} onChange={(e) => setSettingsForm({ ...settingsForm, instagram: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">TikTok URL</label><div className="relative"><LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="url" value={settingsForm.tiktok} onChange={(e) => setSettingsForm({ ...settingsForm, tiktok: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Facebook URL</label><div className="relative"><LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="url" value={settingsForm.facebook} onChange={(e) => setSettingsForm({ ...settingsForm, facebook: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div></div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={handleSaveSettings} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${settingsSaved ? "bg-green-500 text-white" : "bg-brand-black text-white hover:bg-gray-800"}`}>
                    {settingsSaved ? <><Check className="w-4 h-4" />Saved!</> : <><Save className="w-4 h-4" />Save Links</>}
                  </button>
                </div>
              </motion.div>
            )}

            {settingsSubTab === "homepage" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 max-w-xl">
                <h3 className="font-semibold text-brand-black mb-6 flex items-center gap-2"><Home className="w-4 h-4" />Home Page Content</h3>
                <div className="space-y-4">
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Brand Name</label><input type="text" value={settingsForm.brandName} onChange={(e) => setSettingsForm({ ...settingsForm, brandName: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Tagline</label><input type="text" value={settingsForm.tagline} onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Sub Tagline</label><input type="text" value={settingsForm.subTagline} onChange={(e) => setSettingsForm({ ...settingsForm, subTagline: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Hero Title (use \n for line break)</label><textarea rows={2} value={settingsForm.heroTitle} onChange={(e) => setSettingsForm({ ...settingsForm, heroTitle: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm resize-none" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Hero Subtitle</label><textarea rows={2} value={settingsForm.heroSubtitle} onChange={(e) => setSettingsForm({ ...settingsForm, heroSubtitle: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm resize-none" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Primary CTA Text</label><input type="text" value={settingsForm.heroCtaPrimary} onChange={(e) => setSettingsForm({ ...settingsForm, heroCtaPrimary: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Secondary CTA Text</label><input type="text" value={settingsForm.heroCtaSecondary} onChange={(e) => setSettingsForm({ ...settingsForm, heroCtaSecondary: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">About Title</label><textarea rows={2} value={settingsForm.aboutTitle} onChange={(e) => setSettingsForm({ ...settingsForm, aboutTitle: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm resize-none" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">About Content</label><textarea rows={4} value={settingsForm.aboutContent} onChange={(e) => setSettingsForm({ ...settingsForm, aboutContent: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm resize-none" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Newsletter Title</label><input type="text" value={settingsForm.newsletterTitle} onChange={(e) => setSettingsForm({ ...settingsForm, newsletterTitle: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Newsletter Text</label><textarea rows={3} value={settingsForm.newsletterText} onChange={(e) => setSettingsForm({ ...settingsForm, newsletterText: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm resize-none" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Footer Text</label><textarea rows={2} value={settingsForm.footerText} onChange={(e) => setSettingsForm({ ...settingsForm, footerText: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm resize-none" /></div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={handleSaveSettings} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${settingsSaved ? "bg-green-500 text-white" : "bg-brand-black text-white hover:bg-gray-800"}`}>
                    {settingsSaved ? <><Check className="w-4 h-4" />Saved!</> : <><Save className="w-4 h-4" />Save Changes</>}
                  </button>
                  <button onClick={() => { resetSettings(); setSettingsForm(settings); }} className="flex items-center gap-2 px-6 py-2.5 border border-gray-200 text-brand-black rounded-lg text-sm font-medium hover:bg-light-gray transition-colors"><RotateCcw className="w-4 h-4" />Reset</button>
                </div>
              </motion.div>
            )}

            {settingsSubTab === "location" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 max-w-xl">
                <h3 className="font-semibold text-brand-black mb-6 flex items-center gap-2"><MapPin className="w-4 h-4" />Location & Contact</h3>
                <div className="space-y-4">
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Store Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="email" value={settingsForm.email} onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Phone Number</label><div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input type="tel" value={settingsForm.phone} onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">WhatsApp Number (no +)</label><input type="text" value={settingsForm.whatsapp} onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Address</label><input type="text" value={settingsForm.address} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">City</label><input type="text" value={settingsForm.city} onChange={(e) => setSettingsForm({ ...settingsForm, city: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                    <div><label className="text-xs font-medium text-gray-600 mb-1 block">Country</label><input type="text" value={settingsForm.country} onChange={(e) => setSettingsForm({ ...settingsForm, country: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={handleSaveSettings} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${settingsSaved ? "bg-green-500 text-white" : "bg-brand-black text-white hover:bg-gray-800"}`}>
                    {settingsSaved ? <><Check className="w-4 h-4" />Saved!</> : <><Save className="w-4 h-4" />Save Contact Info</>}
                  </button>
                </div>
              </motion.div>
            )}

            {settingsSubTab === "general" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 max-w-xl">
                <h3 className="font-semibold text-brand-black mb-6 flex items-center gap-2"><Settings className="w-4 h-4" />General Settings</h3>
                <div className="space-y-4">
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Currency</label><select value={settingsForm.currency} onChange={(e) => setSettingsForm({ ...settingsForm, currency: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm bg-white"><option value="USD">USD ($)</option><option value="EUR">EUR (&euro;)</option><option value="GBP">GBP (&pound;)</option><option value="LBP">LBP (LL)</option></select></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Free Shipping Threshold ($)</label><input type="number" value={settingsForm.freeShippingThreshold} onChange={(e) => setSettingsForm({ ...settingsForm, freeShippingThreshold: Number(e.target.value) })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-600 mb-1 block">Shipping Cost ($)</label><input type="number" value={settingsForm.shippingCost} onChange={(e) => setSettingsForm({ ...settingsForm, shippingCost: Number(e.target.value) })} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={handleSaveSettings} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${settingsSaved ? "bg-green-500 text-white" : "bg-brand-black text-white hover:bg-gray-800"}`}>
                    {settingsSaved ? <><Check className="w-4 h-4" />Saved!</> : <><Save className="w-4 h-4" />Save Settings</>}
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </main>
  );
}
