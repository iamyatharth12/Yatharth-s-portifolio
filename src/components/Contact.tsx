'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sectionReveal, contactCTAAnimation } from '../lib/motion';
import { Mail, Send, CheckCircle2, User, FileText, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [activeBudget, setActiveBudget] = useState('$10k - $25k');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const budgets = ['$5k - $10k', '$10k - $25k', '$25k - $50k', '$50k+'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    // Simulate high-end server endpoint post
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  return (
    <section id="contact" className="relative py-28 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-20">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionReveal}
          className="mb-16 text-center"
        >
          <div className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-space mb-3">
            Secure Collaborations
          </div>
          <h2 className="font-space font-extrabold text-4xl md:text-6xl text-slate-100 tracking-tight">
            INITIATE ENGAGEMENT
          </h2>
          <div className="w-[120px] h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500 mt-6 mx-auto" />
        </motion.div>

        {/* Contact Form Board */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionReveal}
          className="glass-panel rounded-3xl p-6 md:p-12 border-white/05 relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-cyan-400" />
                      Your Identity
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Yatharth"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full glass-panel-dark border-white/05 hover:border-white/10 focus:border-cyan-500/30 focus:outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm transition-all focus:bg-white/[0.04]"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-cyan-400" />
                      Secure Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. yatharth@agency.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full glass-panel-dark border-white/05 hover:border-white/10 focus:border-cyan-500/30 focus:outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm transition-all focus:bg-white/[0.04]"
                    />
                  </div>
                </div>

                {/* Budget Chips Selector */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Approximate Project Scope
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {budgets.map((budget) => {
                      const isSelected = activeBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setActiveBudget(budget)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider select-none border transition-all duration-300 ${
                            isSelected 
                              ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/15 border-cyan-500/40 text-cyan-200 shadow-md shadow-cyan-500/05 scale-102' 
                              : 'glass-panel-dark border-white/05 hover:border-white/10 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-cyan-400" />
                    Project Scope Detail
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Briefly state your core project challenges and what high-end assets you require engineered."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full glass-panel-dark border-white/05 hover:border-white/10 focus:border-cyan-500/30 focus:outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm transition-all focus:bg-white/[0.04] resize-none"
                  />
                </div>

                {/* Premium Liquid CTA Button */}
                <div className="flex justify-end pt-4">
                  <motion.button
                    variants={contactCTAAnimation}
                    initial="idle"
                    whileHover="hover"
                    whileTap="tap"
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold font-space text-xs md:text-sm uppercase tracking-widest text-slate-900 bg-white relative overflow-hidden flex items-center justify-center gap-3 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed select-none group"
                  >
                    {/* Glowing sweep overlay on hover */}
                    <span className="absolute inset-0 w-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 group-hover:w-full transition-all duration-700 ease-out -z-10" />
                    
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                        Encrypting Data...
                      </span>
                    ) : (
                      <>
                        <span className="group-hover:text-white transition-colors duration-300">Transmit Brief</span>
                        <Send className="w-4 h-4 text-slate-900 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="text-center py-16 flex flex-col items-center justify-center space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
                >
                  <CheckCircle2 className="w-20 h-20 text-cyan-400 animate-pulse" />
                </motion.div>
                <div className="space-y-2">
                  <h3 className="font-space font-extrabold text-2xl md:text-3xl text-slate-100 tracking-tight">
                    TRANSMISSION SECURED
                  </h3>
                  <p className="text-slate-400 font-sans text-sm md:text-base max-w-md font-light leading-relaxed">
                    Thank you for your request. Your strategic proposal has been encrypted and successfully routed. I will evaluate your requirements and reach out within 12 hours.
                  </p>
                </div>
                
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold font-space tracking-wider uppercase glass-panel border-white/10 hover:bg-white/05 text-slate-300 hover:text-white transition-colors flex items-center gap-2"
                >
                  Return to Dashboard
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Small footer closure line */}
        <div className="text-center mt-16 text-slate-600 text-[10px] md:text-xs font-sans font-light select-none tracking-widest uppercase">
          © 2026 YATHARTH. ALL ASSETS CLASSIFIED & ENCRYPTED.
        </div>
      </div>
    </section>
  );
}
