import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import type { Product } from "../data/products";

interface WhatsAppButtonProps {
  product: Product;
  size?: string;
  className?: string;
  fullWidth?: boolean;
}

export function generateWhatsAppLink(product: Product, size?: string): string {
  const sizeText = size ? `%0ASize:%20${encodeURIComponent(size)}` : "";
  const text = `Hello%20GLOBALE%20STORE,%0A%0AI%20would%20like%20to%20order:%0A%0AProduct:%20${encodeURIComponent(product.name)}%0APrice:%20$${product.price}${sizeText}%0A%0AName:%20______%0AAddress:%20______%0A%0APlease%20confirm%20my%20order.`;
  return `https://wa.me/96171085511?text=${text}`;
}

export default function WhatsAppButton({
  product,
  size,
  className = "",
  fullWidth = false,
}: WhatsAppButtonProps) {
  return (
    <motion.a
      href={generateWhatsAppLink(product, size)}
      target="_blank"
      rel="noopener noreferrer"
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full font-medium text-sm tracking-wide transition-all hover:bg-green-600 ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      <span className="relative flex items-center justify-center">
        <MessageCircle className="w-4 h-4" />
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
      </span>
      Order on WhatsApp
    </motion.a>
  );
}
