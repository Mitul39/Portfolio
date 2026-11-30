"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const socials = [
    { icon: FiGithub, href: "https://github.com/mitul", label: "GitHub" },
    { icon: FiLinkedin, href: "https://linkedin.com/in/mitul", label: "LinkedIn" },
    { icon: FiTwitter, href: "https://twitter.com/mitul", label: "Twitter" },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-accent font-mono text-sm tracking-wider uppercase">// Get in Touch</span>
          <h2 className="section-heading mt-3">Let&apos;s <span className="gradient-text">Connect</span></h2>
          <p className="section-subheading">Have a project idea or just want to say hello? I&apos;d love to hear from you.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="font-heading text-lg font-bold mb-1">Contact Info</h3>
                <p className="text-sm text-gray-400">Reach out through any channel.</p>
              </div>
              <a href="mailto:mitul@example.com" className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-all"><FiMail className="w-4 h-4 text-primary" /></div>
                <div><p className="text-xs text-gray-500">Email</p><p className="text-sm text-gray-300 group-hover:text-primary transition-colors">mitul@example.com</p></div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center"><FiMapPin className="w-4 h-4 text-secondary" /></div>
                <div><p className="text-xs text-gray-500">Location</p><p className="text-sm text-gray-300">India 🇮🇳</p></div>
              </div>
              <div className="pt-4 border-t border-white/5">
                <p className="text-xs text-gray-500 mb-3">Follow me</p>
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-all"><s.icon className="w-4 h-4" /></motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className="block text-xs text-gray-500 mb-1.5 font-medium">Name</label><input type="text" placeholder="John Doe" value={formState.name} onChange={(e) => setFormState(p => ({ ...p, name: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 transition-all" required /></div>
                <div><label className="block text-xs text-gray-500 mb-1.5 font-medium">Email</label><input type="email" placeholder="john@example.com" value={formState.email} onChange={(e) => setFormState(p => ({ ...p, email: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 transition-all" required /></div>
              </div>
              <div><label className="block text-xs text-gray-500 mb-1.5 font-medium">Subject</label><input type="text" placeholder="Project Collaboration" value={formState.subject} onChange={(e) => setFormState(p => ({ ...p, subject: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 transition-all" required /></div>
              <div><label className="block text-xs text-gray-500 mb-1.5 font-medium">Message</label><textarea placeholder="Tell me about your project..." rows={5} value={formState.message} onChange={(e) => setFormState(p => ({ ...p, message: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 transition-all resize-none" required /></div>
              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary w-full justify-center">
                {sent ? <span>✓ Message Sent!</span> : <span className="flex items-center gap-2"><FiSend className="w-4 h-4" />Send Message</span>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
