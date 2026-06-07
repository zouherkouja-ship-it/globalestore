import { useState, useEffect } from "react";
import { products as defaultProducts, type Product } from "../data/products";

const PRODUCTS_KEY = "globale_admin_products";

function loadProducts(): Product[] {
  try {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((p: any) => ({
        ...p,
        originalPrice: p.originalPrice || undefined,
      }));
    }
  } catch {
    // fallback to defaults
  }
  return defaultProducts;
}

export function useStoreData() {
  const [storeProducts, setStoreProducts] = useState<Product[]>(loadProducts);

  useEffect(() => {
    const handleStorage = () => {
      setStoreProducts(loadProducts());
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Also poll for changes since localStorage events don't fire in same tab
  useEffect(() => {
    const interval = setInterval(() => {
      const current = loadProducts();
      setStoreProducts((prev) => {
        if (JSON.stringify(prev) !== JSON.stringify(current)) {
          return current;
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return { storeProducts };
}
