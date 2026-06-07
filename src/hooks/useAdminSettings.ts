import { useState, useEffect, useCallback } from "react";

export interface SiteSettings {
  brandName: string;
  tagline: string;
  subTagline: string;
  description: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  country: string;
  instagram: string;
  tiktok: string;
  facebook: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  aboutTitle: string;
  aboutContent: string;
  newsletterTitle: string;
  newsletterText: string;
  footerText: string;
  currency: string;
  freeShippingThreshold: number;
  shippingCost: number;
}

export interface AdminProfile {
  name: string;
  email: string;
  password: string;
}

const SETTINGS_KEY = "globale_site_settings";
const PROFILE_KEY = "globale_admin_profile";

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

const DEFAULT_PROFILE: AdminProfile = {
  name: "Admin",
  email: "admin@globale.store",
  password: "admin123",
};

function loadSettings(): SiteSettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(settings: SiteSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function loadProfile(): AdminProfile {
  try {
    const stored = localStorage.getItem(PROFILE_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

function saveProfile(profile: AdminProfile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function useAdminSettings() {
  const [settings, setSettings] = useState<SiteSettings>(loadSettings);
  const [profile, setProfile] = useState<AdminProfile>(loadProfile);

  useEffect(() => saveSettings(settings), [settings]);
  useEffect(() => saveProfile(profile), [profile]);

  const updateSettings = useCallback(
    (updates: Partial<SiteSettings>) => {
      setSettings((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const updateProfile = useCallback(
    (updates: Partial<AdminProfile>) => {
      setProfile((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return {
    settings,
    profile,
    updateSettings,
    updateProfile,
    resetSettings,
  };
}
