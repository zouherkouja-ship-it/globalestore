import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";


const galleryImages = [
  { src: "/images/product-folded.jpg", label: "Folded View" },
  { src: "/images/product-front.jpg", label: "Front View" },
  { src: "/images/product-embroidery.jpg", label: "Close-up Embroidery" },
  { src: "/images/product-lifestyle.jpg", label: "Lifestyle Flat Lay" },
];

export default function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <section className="py-24 bg-light-gray" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-sky-blue">
            Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mt-3">
            Product Gallery
          </h2>
          <p className="text-gray-500 mt-3 max-w-md mx-auto">
            Explore every detail of our signature piece
          </p>
        </motion.div>

        {/* Main Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-6"
        >
          <div
            className="relative rounded-2xl overflow-hidden bg-white aspect-[16/9] cursor-pointer group"
            onClick={() => setFullscreen(true)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImage}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].label}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-full p-3">
                <ZoomIn className="w-6 h-6 text-brand-black" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 px-4 py-2 bg-white/90 rounded-full text-sm font-medium">
              {galleryImages[selectedImage].label}
            </div>
          </div>
        </motion.div>

        {/* Thumbnails */}
        <div className="grid grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedImage(index)}
              className={`relative rounded-xl overflow-hidden aspect-square transition-all ${
                selectedImage === index
                  ? "ring-2 ring-brand-black ring-offset-2"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={image.src}
                alt={image.label}
                className="w-full h-full object-cover"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setFullscreen(false)}
          >
            <button
              className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              onClick={() => setFullscreen(false)}
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].label}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    selectedImage === index
                      ? "bg-white w-8"
                      : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
