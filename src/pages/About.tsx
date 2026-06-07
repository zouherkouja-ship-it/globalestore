import { motion } from "framer-motion";
import { Target, Eye, Heart, Award } from "lucide-react";
import { useSiteSettings } from "../hooks/useSiteSettings";

export default function About() {
  const { siteSettings } = useSiteSettings();
  const aboutTitleLines = siteSettings.aboutTitle.split("\n");

  return (
    <main className="pt-24 pb-16 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
          <span className="text-xs font-semibold tracking-widest uppercase text-sky-blue">Our Story</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-brand-black mt-4 mb-6">
            {aboutTitleLines.map((line, i) => (
              <span key={i}>{line}{i < aboutTitleLines.length - 1 && <br />}</span>
            ))}
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">{siteSettings.aboutContent}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Target, title: "Our Mission", text: "To redefine everyday fashion with premium minimal pieces that last." },
            { icon: Eye, title: "Our Vision", text: "A world where everyone dresses with confidence and simplicity." },
            { icon: Heart, title: "Our Values", text: "Quality over quantity. Sustainability in every thread." },
            { icon: Award, title: "Our Promise", text: "Premium materials, ethical production, honest pricing." },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-8 rounded-2xl bg-light-gray">
              <div className="w-12 h-12 rounded-xl bg-sky-blue/20 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-brand-black" /></div>
              <h3 className="font-semibold text-brand-black mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="/images/product-lifestyle.jpg" alt="Our story" className="rounded-2xl w-full aspect-[4/3] object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-brand-black mb-4">Crafted with Care</h2>
            <p className="text-gray-600 leading-relaxed mb-4">Every {siteSettings.brandName} piece begins with the finest cotton, sourced from sustainable suppliers. Our embroidery is done by skilled artisans who take pride in every stitch.</p>
            <p className="text-gray-600 leading-relaxed mb-6">We believe that true luxury lies in simplicity. No loud logos, no unnecessary details — just pure, thoughtful design that speaks for itself.</p>
            <div className="flex gap-8">
              <div><p className="text-3xl font-bold text-brand-black">1500+</p><p className="text-sm text-gray-500">Happy Customers</p></div>
              <div><p className="text-3xl font-bold text-brand-black">6</p><p className="text-sm text-gray-500">Products</p></div>
              <div><p className="text-3xl font-bold text-brand-black">4.9</p><p className="text-sm text-gray-500">Average Rating</p></div>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center p-12 rounded-3xl bg-brand-black">
          <h2 className="text-3xl font-bold text-white mb-4">Join the Movement</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">Be part of a community that values quality, simplicity, and style.</p>
          <a href={`https://wa.me/${siteSettings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-sky-blue text-brand-black rounded-full font-medium text-sm hover:bg-white transition-colors">Order on WhatsApp</a>
        </motion.div>
      </div>
    </main>
  );
}
