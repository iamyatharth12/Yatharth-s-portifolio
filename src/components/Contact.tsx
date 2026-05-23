'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sectionReveal, contactCTAAnimation } from '../lib/motion';
import { Mail, Send, CheckCircle2, User, FileText, ArrowRight, Copy, Check } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [activeProjectType, setActiveProjectType] = useState('Startup MVP');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const projectTypes = [
    'Portfolio Website',
    'Startup MVP',
    'SaaS / Product Build',
    'AI / Developer Tool',
    'Interactive Experience',
    'Collaboration / Other'
  ];
  const directEmail = 'shivamyatharth9@gmail.com';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(directEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
          <div className="text-xs uppercase tracking-widest text-purple-400 font-bold font-space mb-3">
            Get In Touch
          </div>
          <h2 className="font-space font-extrabold text-4xl md:text-6xl text-slate-100 tracking-tight">
            LET'S BUILD SOMETHING
          </h2>
          <div className="w-[120px] h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 mt-6 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          {/* Direct Mail Card */}
          <div className="lg:col-span-4 glass-panel rounded-3xl p-6 border-white/05 flex flex-col justify-between h-full min-h-[220px] lg:min-h-[280px] select-none hover:border-white/10 transition-all duration-300">
            <div>
              <div className="flex items-center gap-2 mb-4 text-xs font-semibold tracking-wider text-purple-400 uppercase">
                <Mail className="w-4 h-4 text-purple-400" />
                Direct Email
              </div>
              <p className="text-slate-400 text-xs leading-relaxed font-sans font-light mb-6">
                Have a clear vision or want to chat directly? Drop a line directly to my primary email. I respond fast.
              </p>
            </div>
            
            <div className="space-y-4 mt-auto">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">// DIRECT EMAIL</div>
              <div 
                onClick={handleCopy}
                className="glass-panel-dark border-white/05 hover:border-white/12 rounded-xl p-3 flex justify-between items-center cursor-pointer transition-all active:scale-98"
              >
                <span className="text-[10px] sm:text-xs font-mono text-purple-300 truncate pr-2">{directEmail}</span>
                <span className="p-1.5 rounded-md glass-panel border-white/10 text-slate-400 hover:text-white">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form Board */}
          <div className="lg:col-span-8">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-100px' }}
              variants={sectionReveal}
              className="glass-panel rounded-3xl p-6 md:p-10 border-white/05 relative overflow-hidden"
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
                          <User className="w-3.5 h-3.5 text-purple-400" />
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Shivam"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full glass-panel-dark border-white/05 hover:border-white/10 focus:border-purple-500/30 focus:outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm transition-all focus:bg-white/[0.04]"
                        />
                      </div>

                      {/* Email Input */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-purple-400" />
                          Your Email
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. shivamyatharth9@gmail.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full glass-panel-dark border-white/05 hover:border-white/10 focus:border-purple-500/30 focus:outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm transition-all focus:bg-white/[0.04]"
                        />
                      </div>
                    </div>

                    {/* Project Type Selector */}
                    <div className="space-y-3">
                      <label className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        What are we building?
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {projectTypes.map((type) => {
                          const isSelected = activeProjectType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setActiveProjectType(type)}
                              className={`px-4 py-2.5 rounded-xl text-[10px] sm:text-xs font-semibold uppercase tracking-wider select-none border transition-all duration-300 ${
                                isSelected 
                                  ? 'bg-gradient-to-r from-purple-500/15 to-indigo-500/20 border-purple-500/30 text-purple-300 shadow-md shadow-purple-500/05 scale-102' 
                                  : 'glass-panel-dark border-white/05 hover:border-white/10 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Message Input */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-purple-400" />
                        What's the idea?
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell me about your project, timeline, or what you want to collaborate on. Let's make it happen."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full glass-panel-dark border-white/05 hover:border-white/10 focus:border-purple-500/30 focus:outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm transition-all focus:bg-white/[0.04] resize-none"
                      />
                    </div>

                    {/* Premium Liquid CTA Button */}
                    <div className="flex justify-end pt-4">
                      <Magnetic range={50}>
                        <motion.button
                          variants={contactCTAAnimation}
                          initial="idle"
                          whileHover="hover"
                          whileTap="tap"
                          type="submit"
                          disabled={loading}
                          className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold font-space text-xs md:text-sm uppercase tracking-widest text-slate-900 bg-white relative overflow-hidden flex items-center justify-center gap-3 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed select-none group cursor-pointer"
                        >
                          {/* Glowing sweep overlay on hover */}
                          <span className="absolute inset-0 w-0 bg-gradient-to-r from-purple-500 via-indigo-500 to-slate-400 group-hover:w-full transition-all duration-700 ease-out -z-10" />
                          
                          {loading ? (
                            <span className="flex items-center gap-2">
                              <span className="w-4 h-4 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                              Sending...
                            </span>
                          ) : (
                            <>
                              <span className="group-hover:text-white transition-colors duration-300">Send Message</span>
                              <Send className="w-4 h-4 text-slate-900 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                            </>
                          )}
                        </motion.button>
                      </Magnetic>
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
                      <CheckCircle2 className="w-20 h-20 text-purple-400 animate-pulse" />
                    </motion.div>
                    <div className="space-y-2">
                      <h3 className="font-space font-extrabold text-2xl md:text-3xl text-slate-100 tracking-tight">
                        MESSAGE SENT!
                      </h3>
                      <p className="text-slate-400 font-sans text-sm md:text-base max-w-md font-light leading-relaxed">
                        Thanks for reaching out! I've received your project details and will get back to you soon—typically within a few hours.
                      </p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', message: '' });
                      }}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold font-space tracking-wider uppercase glass-panel border-white/10 hover:bg-white/05 text-slate-300 hover:text-white transition-colors flex items-center gap-2"
                    >
                      Send Another Message
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Small footer closure line */}
        <div className="text-center mt-16 text-slate-600 text-[10px] md:text-xs font-sans font-light select-none tracking-widest uppercase">
          © 2026 YATHARTH. ALL ASSETS CLASSIFIED & ENCRYPTED.
        </div>
      </div>
    </section>
  );
}
