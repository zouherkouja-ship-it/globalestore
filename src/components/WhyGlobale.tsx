import { motion } from "framer-motion";
import {
  Gem,
  Truck,
  ShieldCheck,
  Banknote,
  Headphones,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Premium Quality",
    description:
      "Every piece is crafted from the finest materials with meticulous attention to detail.",
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    description:
      "Express delivery worldwide. Track your order in real-time from our warehouse to your door.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    description:
      "256-bit SSL encryption protects your data. Shop with complete peace of mind.",
  },
  {
    icon: Banknote,
    title: "Cash On Delivery",
    description:
      "Available across Lebanon. Pay when you receive your order.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our dedicated team is always here to help via WhatsApp, email, or phone.",
  },
  {
    icon: Sparkles,
    title: "Minimal Luxury",
    description:
      "Timeless designs that transcend trends. Built to last, designed to impress.",
  },
];

export default function WhyGlobale() {
  return (
    <section className="py-24 bg-white" id="why-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-sky-blue">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mt-3">
            The GLOBALE Difference
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-2xl bg-light-gray hover:bg-sky-blue/10 transition-all duration-300 border border-transparent hover:border-sky-blue/20"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-blue/20 flex items-center justify-center mb-5 group-hover:bg-sky-blue/30 transition-colors">
                <feature.icon className="w-6 h-6 text-brand-black" />
              </div>
              <h3 className="text-lg font-semibold text-brand-black mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
