import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Check, ArrowRight } from "lucide-react";
import { useSiteSettings } from "../hooks/useSiteSettings";

export default function Newsletter() {
  const { siteSettings } = useSiteSettings();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setTimeout(() => { setSubscribed(false); setEmail(""); }, 3000); }
  };

  return (
    <section className="py-24 bg-brand-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="w-14 h-14 rounded-full bg-sky-blue/20 flex items-center justify-center mx-auto mb-6"><Mail className="w-7 h-7 text-sky-blue" /></div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{siteSettings.newsletterTitle}</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">{siteSettings.newsletterText}</p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="email" required placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-sky-blue focus:outline-none text-sm" />
            </div>
            <motion.button whileTap={{ scale: 0.97 }} type="submit" className={`flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-medium text-sm transition-all ${subscribed ? "bg-green-500 text-white" : "bg-sky-blue text-brand-black hover:bg-white"}`}>
              {subscribed ? <><Check className="w-4 h-4" />Subscribed!</> : <>{siteSettings.heroCtaPrimary}<ArrowRight className="w-4 h-4" /></>}
            </motion.button>
          </form>
          <p className="text-gray-500 text-xs mt-4">No spam, ever. Unsubscribe anytime.</p>
        </motion.div>
      </div>
    </section>
  );
}
