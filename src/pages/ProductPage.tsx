import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Check,
  ChevronLeft,
  ChevronRight,
  Truck,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { reviews } from "../data/products";
import { useStoreData } from "../hooks/useStoreData";
import WhatsAppButton from "../components/WhatsAppButton";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { storeProducts } = useStoreData();
  const product = storeProducts.find((p) => p.id === id) || storeProducts[0];
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "M");
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || "Sky Blue");
  const [activeTab, setActiveTab] = useState<"details" | "reviews">("details");

  if (!product) {
    return (
      <main className="pt-24 pb-16 min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Product not found</p>
          <Link to="/shop" className="text-sky-blue hover:text-brand-black transition-colors">Back to Shop</Link>
        </div>
      </main>
    );
  }

  const nextImage = () =>
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  const prevImage = () =>
    setSelectedImage(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    );

  return (
    <main className="pt-24 pb-16 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-brand-black transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-brand-black transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-brand-black">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden bg-light-gray aspect-square mb-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden transition-all ${
                    selectedImage === i
                      ? "ring-2 ring-brand-black"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-brand-black mb-3">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-brand-black">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Color */}
            {product.colors.length > 1 && (
              <div className="mb-6">
                <label className="text-sm font-medium text-brand-black mb-3 block">
                  Color
                </label>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedColor === color
                          ? "bg-brand-black text-white"
                          : "bg-light-gray text-brand-black hover:bg-gray-200"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            <div className="mb-6">
              <label className="text-sm font-medium text-brand-black mb-3 block">
                Size
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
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
            <div className="mb-8">
              <WhatsAppButton
                product={product}
                size={selectedSize}
                fullWidth
                className="py-4 text-base"
              />
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-light-gray rounded-xl mb-8">
              <div className="text-center">
                <Truck className="w-5 h-5 text-sky-blue mx-auto mb-1" />
                <p className="text-xs text-gray-600">Fast Shipping</p>
              </div>
              <div className="text-center">
                <ShieldCheck className="w-5 h-5 text-sky-blue mx-auto mb-1" />
                <p className="text-xs text-gray-600">Premium Quality</p>
              </div>
              <div className="text-center">
                <RotateCcw className="w-5 h-5 text-sky-blue mx-auto mb-1" />
                <p className="text-xs text-gray-600">Easy Returns</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <div className="flex gap-6">
                <button
                  onClick={() => setActiveTab("details")}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === "details"
                      ? "text-brand-black border-b-2 border-brand-black"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Details
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === "reviews"
                      ? "text-brand-black border-b-2 border-brand-black"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Reviews ({reviews.length})
                </button>
              </div>
            </div>

            {activeTab === "details" ? (
              <div>
                <h4 className="font-medium text-brand-black mb-3">Features</h4>
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-sky-blue" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.slice(0, 3).map((review) => (
                  <div key={review.id} className="p-4 bg-light-gray rounded-xl">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">"{review.text}"</p>
                    <p className="text-xs text-gray-400">
                      {review.name} — {review.date}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
