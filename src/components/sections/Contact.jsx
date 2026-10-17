import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import Card3DTilt from '../ui/Card3DTilt';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 aurora-bg relative">
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#FF00E5] uppercase">
            // Contact
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-3">
            Let's Build <span className="gradient-text">Something</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4">
            {[
              { icon: Mail, label: 'Email', value: 'bestofbestsbob@gmail.com', color: '#00F0FF' },
              { icon: Phone, label: 'Phone', value: 'SOON', color: '#7B61FF' },
              { icon: MapPin, label: 'Location', value: 'Noida,Uttar Pradesh, India', color: '#00FF94' },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card3DTilt className="flex items-center gap-4 p-5">
                    <div
                      className="p-3 rounded-xl"
                      style={{
                        background: `${c.color}15`,
                        border: `1px solid ${c.color}40`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: c.color }} />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider font-mono">
                        {c.label}
                      </p>
                      <p className="text-white font-medium">{c.value}</p>
                    </div>
                  </Card3DTilt>
                </motion.div>
              );
            })}
          </div>

          <Card3DTilt className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F0FF] transition"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F0FF] transition"
              />
              <textarea
                rows={5}
                placeholder="Your Message"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F0FF] transition resize-none"
              />
              <button
                type="submit"
                className="group relative w-full px-6 py-3.5 rounded-xl font-bold text-[#0A0A0F] overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#00F0FF] via-[#7B61FF] to-[#FF00E5] bg-[length:200%_200%] animate-gradient-x" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  {sent ? 'Message Sent!' : 'Send Message'}
                </span>
              </button>
            </form>
          </Card3DTilt>
        </div>
      </div>
    </section>
  );
}