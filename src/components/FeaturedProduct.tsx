import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useStoreData } from "../hooks/useStoreData";
import WhatsAppButton from "./WhatsAppButton";

export default function FeaturedProduct() {
  const { storeProducts } = useStoreData();
  const featuredProduct = storeProducts[0];
  const [selectedSize, setSelectedSize] = useState("M");

  if (!featuredProduct) return null;

  return (
    <section className="py-24 bg-white" id="featured">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-sky-blue">
            Featured Product
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mt-3">
            Sky Blue Embroidered Smiley Tee
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-light-gray aspect-square">
              <img
                src={featuredProduct.images[1]}
                alt={featuredProduct.name}
                className="w-full h-full object-cover zoom-image"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-sky-blue text-brand-black text-xs font-bold rounded-full">
                BESTSELLER
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-sky-blue/20 rounded-full blur-2xl" />
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-brand-black mb-2">
              {featuredProduct.name}
            </h3>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-brand-black">
                ${featuredProduct.price}
              </span>
              {featuredProduct.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  ${featuredProduct.originalPrice}
                </span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              {featuredProduct.description}
            </p>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="text-sm font-medium text-brand-black mb-3 block">
                Size
              </label>
              <div className="flex flex-wrap gap-2">
                {featuredProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      selectedSize === size
                        ? "bg-brand-black text-white"
                        : "bg-light-gray text-brand-black hover:bg-gray-200"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="flex flex-col gap-4">
              <WhatsAppButton
                product={featuredProduct}
                size={selectedSize}
                fullWidth
              />
              <Link
                to="/product/sky-blue-smiley-tee"
                className="inline-flex items-center justify-center gap-1 text-sm font-medium text-sky-blue hover:text-brand-black transition-colors"
              >
                View Full Details
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
