import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";
import { useSiteSettings } from "../hooks/useSiteSettings";

export default function Footer() {
  const { siteSettings } = useSiteSettings();
  const footerLines = siteSettings.footerText.split("\n");

  return (
    <footer className="bg-brand-black text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-2">
              {siteSettings.brandName}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {footerLines.map((line, i) => (
                <span key={i}>{line}{i < footerLines.length - 1 && <br />}</span>
              ))}
            </p>
            <div className="flex gap-3">
              {siteSettings.instagram && (
                <a href={siteSettings.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-blue hover:text-brand-black transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
              )}
              {siteSettings.tiktok && (
                <a href={siteSettings.tiktok} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-blue hover:text-brand-black transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.89 2.89 2.89 0 012.88-2.89c.2 0 .39.02.58.06V9.35a6.37 6.37 0 00-.58-.03A6.34 6.34 0 002.5 15.66a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.17a8.13 8.13 0 004.76 1.53V6.38a4.86 4.86 0 01-.35-.69z"/></svg>
                </a>
              )}
              {siteSettings.facebook && (
                <a href={siteSettings.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-blue hover:text-brand-black transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
              )}
              <a
                href={`https://wa.me/${siteSettings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">
              Shop
            </h4>
            <ul className="space-y-3">
              {["All Products", "T-Shirts", "Hoodies", "Accessories", "New Arrivals"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to="/shop"
                      className="text-gray-400 text-sm hover:text-sky-blue transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">
              Support
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Contact Us", path: "/contact" },
                { name: "Shipping Info", path: "/contact" },
                { name: "Returns", path: "/contact" },
                { name: "Size Guide", path: "/contact" },
                { name: "FAQ", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-gray-400 text-sm hover:text-sky-blue transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${siteSettings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm hover:text-sky-blue transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  {siteSettings.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="text-gray-400 text-sm hover:text-sky-blue transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  {siteSettings.email}
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            Copyright &copy; 2026 {siteSettings.brandName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/"
              className="text-gray-500 text-xs hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/"
              className="text-gray-500 text-xs hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
