import { useState, useEffect } from "react";
import type { SiteSettings } from "./useAdminSettings";

const SETTINGS_KEY = "globale_site_settings";

const DEFAULT_SETTINGS: SiteSettings = {
  brandName: "GLOBALE STORE",
  tagline: "Wear Simplicity. Feel Premium.",
  subTagline: "Minimal Fashion For Everyone.",
  description: "Minimal Fashion. Maximum Style.",
  email: "support@globale.store",
  phone: "+961 71 085 511",
  whatsapp: "96171085511",
  address: "Beirut",
  city: "Beirut",
  country: "Lebanon",
  instagram: "https://www.instagram.com/globale.store",
  tiktok: "https://www.tiktok.com/@globalestore1",
  facebook: "https://www.facebook.com/globalestore22",
  heroTitle: "GLOBALE\nSTORE",
  heroSubtitle: "Wear Simplicity.\nFeel Premium.",
  heroCtaPrimary: "Shop Now",
  heroCtaSecondary: "WhatsApp Order",
  aboutTitle: "Minimal Fashion.\nMaximum Style.",
  aboutContent:
    "GLOBALE STORE was born from a simple belief: fashion should be effortless, timeless, and accessible. We create pieces that speak through quality, not noise.",
  newsletterTitle: "Stay in the Loop",
  newsletterText:
    "Subscribe to get exclusive offers, early access to new drops, and style inspiration delivered to your inbox.",
  footerText: "Minimal Fashion.\nMaximum Style.",
  currency: "USD",
  freeShippingThreshold: 50,
  shippingCost: 5,
};

function loadSettings(): SiteSettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore
  }
  return DEFAULT_SETTINGS;
}

export function useSiteSettings() {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(loadSettings);

  useEffect(() => {
    const handleStorage = () => setSiteSettings(loadSettings());
    window.addEventListener("storage", handleStorage);
    const interval = setInterval(() => {
      const current = loadSettings();
      setSiteSettings((prev) => {
        if (JSON.stringify(prev) !== JSON.stringify(current)) return current;
        return prev;
      });
    }, 1000);
    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  return { siteSettings };
}
