import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useStoreData } from "../hooks/useStoreData";
import { generateWhatsAppLink } from "./WhatsAppButton";

export default function WhatsAppStickyBar() {
  const { storeProducts } = useStoreData();
  const featuredProduct = storeProducts[0];

  if (!featuredProduct) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-gray-200 md:hidden"
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-xs text-gray-500">{featuredProduct.name}</p>
          <p className="text-lg font-bold text-brand-black">
            ${featuredProduct.price}
          </p>
        </div>
        <a
          href={generateWhatsAppLink(featuredProduct)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-2.5 bg-green-500 text-white rounded-full text-sm font-medium animate-pulse"
        >
          <MessageCircle className="w-4 h-4" />
          Order on WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
