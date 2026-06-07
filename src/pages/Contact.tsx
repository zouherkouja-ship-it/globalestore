import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Clock, Send, Check } from "lucide-react";
import { useSiteSettings } from "../hooks/useSiteSettings";

export default function Contact() {
  const { siteSettings } = useSiteSettings();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main className="pt-24 pb-16 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl font-bold text-brand-black mb-3">Get in Touch</h1>
          <p className="text-gray-500 max-w-md mx-auto">We'd love to hear from you. Reach out for any questions or just to say hello.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {[
            { icon: MessageCircle, title: "WhatsApp", info: siteSettings.phone, action: "Message Us", href: `https://wa.me/${siteSettings.whatsapp}` },
            { icon: Mail, title: "Email", info: siteSettings.email, action: "Send Email", href: `mailto:${siteSettings.email}` },
            { icon: Clock, title: "Working Hours", info: "Mon - Sat: 9AM - 6PM", action: `${siteSettings.city} Time`, href: "#" },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="text-center p-8 rounded-2xl bg-light-gray hover:bg-sky-blue/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-sky-blue/20 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-brand-black" /></div>
              <h3 className="font-semibold text-brand-black mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{item.info}</p>
              <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined} className="text-sm font-medium text-sky-blue hover:text-brand-black transition-colors">{item.action}</a>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <h2 className="text-2xl font-bold text-brand-black mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="text-xs font-medium text-gray-600 mb-1 block">Name</label><input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
                <div><label className="text-xs font-medium text-gray-600 mb-1 block">Email</label><input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
              </div>
              <div><label className="text-xs font-medium text-gray-600 mb-1 block">Subject</label><input type="text" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm" /></div>
              <div><label className="text-xs font-medium text-gray-600 mb-1 block">Message</label><textarea required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-sky-blue focus:outline-none text-sm resize-none" /></div>
              <button type="submit" className={`flex items-center justify-center gap-2 w-full py-3 rounded-lg font-medium text-sm transition-all ${submitted ? "bg-green-500 text-white" : "bg-brand-black text-white hover:bg-gray-800"}`}>
                {submitted ? <><Check className="w-4 h-4" />Message Sent!</> : <><Send className="w-4 h-4" />Send Message</>}
              </button>
            </form>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="rounded-2xl overflow-hidden bg-light-gray h-full min-h-[400px] flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin className="w-12 h-12 text-sky-blue mx-auto mb-4" />
              <h3 className="font-semibold text-brand-black mb-2">Based in {siteSettings.country}</h3>
              <p className="text-sm text-gray-500">We ship worldwide from our warehouse in {siteSettings.city}. Cash on delivery available across {siteSettings.country}.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
