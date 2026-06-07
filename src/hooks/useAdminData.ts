import { useState, useEffect, useCallback } from "react";
import { products as defaultProducts } from "../data/products";

export interface AdminProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  sizes: string[];
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  colors: string[];
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  productCount: number;
}

export interface AdminOrder {
  id: string;
  customer: string;
  email: string;
  phone: string;
  address: string;
  items: { name: string; size: string; color: string; quantity: number; price: number }[];
  total: number;
  status: "pending" | "accepted" | "rejected" | "shipped" | "delivered";
  date: string;
  paymentMethod: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  caption: string;
  uploadedAt: string;
}

const STORAGE_KEYS = {
  products: "globale_admin_products",
  categories: "globale_admin_categories",
  orders: "globale_admin_orders",
  gallery: "globale_admin_gallery",
};

const defaultCategories: AdminCategory[] = [
  { id: "cat-1", name: "T-Shirts", slug: "t-shirts", productCount: 3 },
  { id: "cat-2", name: "Hoodies", slug: "hoodies", productCount: 1 },
  { id: "cat-3", name: "Accessories", slug: "accessories", productCount: 2 },
];

const defaultOrders: AdminOrder[] = [
  {
    id: "ORD-001", customer: "Sarah M.", email: "sarah@email.com", phone: "+961 71 000 001",
    address: "Beirut, Lebanon", items: [{ name: "Sky Blue Embroidered Smiley Tee", size: "M", color: "Sky Blue", quantity: 2, price: 25 }],
    total: 50, status: "delivered", date: "2026-01-20", paymentMethod: "Cash on Delivery",
  },
  {
    id: "ORD-002", customer: "James K.", email: "james@email.com", phone: "+961 71 000 002",
    address: "Tripoli, Lebanon", items: [{ name: "White Embroidered Smiley Tee", size: "L", color: "White", quantity: 1, price: 25 }],
    total: 25, status: "shipped", date: "2026-01-19", paymentMethod: "Credit Card",
  },
  {
    id: "ORD-003", customer: "Emily R.", email: "emily@email.com", phone: "+961 71 000 003",
    address: "Sidon, Lebanon", items: [
      { name: "Sky Blue Embroidered Smiley Tee", size: "S", color: "Sky Blue", quantity: 1, price: 25 },
      { name: "Sky Blue Oversized Hoodie", size: "M", color: "Sky Blue", quantity: 1, price: 55 },
    ],
    total: 80, status: "pending", date: "2026-01-18", paymentMethod: "Cash on Delivery",
  },
  {
    id: "ORD-004", customer: "Michael T.", email: "michael@email.com", phone: "+961 71 000 004",
    address: "Jounieh, Lebanon", items: [{ name: "Black Embroidered Smiley Tee", size: "XL", color: "Black", quantity: 1, price: 25 }],
    total: 25, status: "pending", date: "2026-01-18", paymentMethod: "Cash on Delivery",
  },
  {
    id: "ORD-005", customer: "Aisha N.", email: "aisha@email.com", phone: "+961 71 000 005",
    address: "Byblos, Lebanon", items: [
      { name: "Minimal Logo Cap", size: "One Size", color: "Beige", quantity: 1, price: 20 },
      { name: "Premium Essential Socks (3-Pack)", size: "S/M", color: "Multi", quantity: 1, price: 15 },
    ],
    total: 35, status: "accepted", date: "2026-01-17", paymentMethod: "Credit Card",
  },
  {
    id: "ORD-006", customer: "David L.", email: "david@email.com", phone: "+961 71 000 006",
    address: "Zahle, Lebanon", items: [{ name: "Sky Blue Embroidered Smiley Tee", size: "XXL", color: "Sky Blue", quantity: 3, price: 25 }],
    total: 75, status: "rejected", date: "2026-01-16", paymentMethod: "Cash on Delivery",
  },
];

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function useAdminData() {
  const [products, setProducts] = useState<AdminProduct[]>(() =>
    loadFromStorage(STORAGE_KEYS.products, defaultProducts as AdminProduct[])
  );
  const [categories, setCategories] = useState<AdminCategory[]>(() =>
    loadFromStorage(STORAGE_KEYS.categories, defaultCategories)
  );
  const [orders, setOrders] = useState<AdminOrder[]>(() =>
    loadFromStorage(STORAGE_KEYS.orders, defaultOrders)
  );
  const [gallery, setGallery] = useState<GalleryImage[]>(() =>
    loadFromStorage(STORAGE_KEYS.gallery, [])
  );

  useEffect(() => saveToStorage(STORAGE_KEYS.products, products), [products]);
  useEffect(() => saveToStorage(STORAGE_KEYS.categories, categories), [categories]);
  useEffect(() => saveToStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => saveToStorage(STORAGE_KEYS.gallery, gallery), [gallery]);

  const addProduct = useCallback((product: AdminProduct) => {
    setProducts((prev) => [...prev, product]);
    setCategories((prev) =>
      prev.map((c) =>
        c.name === product.category
          ? { ...c, productCount: c.productCount + 1 }
          : c
      )
    );
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<AdminProduct>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addCategory = useCallback((category: AdminCategory) => {
    setCategories((prev) => [...prev, category]);
  }, []);

  const updateCategory = useCallback((id: string, updates: Partial<AdminCategory>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const updateOrderStatus = useCallback(
    (id: string, status: AdminOrder["status"]) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
    },
    []
  );

  const addOrder = useCallback((order: AdminOrder) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const updateOrder = useCallback(
    (id: string, updates: Partial<AdminOrder>) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, ...updates } : o))
      );
    },
    []
  );

  const deleteOrder = useCallback((id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  }, []);

  const addGalleryImage = useCallback((image: GalleryImage) => {
    setGallery((prev) => [...prev, image]);
  }, []);

  const deleteGalleryImage = useCallback((id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const totalRevenue = orders
    .filter((o) => o.status !== "rejected")
    .reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const totalCustomers = new Set(orders.map((o) => o.email)).size;

  return {
    products,
    categories,
    orders,
    gallery,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    updateOrderStatus,
    addOrder,
    updateOrder,
    deleteOrder,
    addGalleryImage,
    deleteGalleryImage,
    totalRevenue,
    totalOrders,
    pendingOrders,
    totalCustomers,
  };
}
