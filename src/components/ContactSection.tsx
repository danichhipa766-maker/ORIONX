import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle2, User, Mail, Phone, MessageSquare, Clock, ShieldCheck } from "lucide-react";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-20 bg-[#050505] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto pb-12">
          <span className="text-[10px] uppercase tracking-[0.4em] text-blue-400 font-bold block mb-2">
            Direct Contact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white font-serif-editorial italic">
            Get in Touch with OrionX
          </h2>
          <p className="text-sm text-gray-400 font-light mt-3 max-w-xl mx-auto leading-relaxed">
            Fill out the form below with your name, email, phone number, and message to reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
          
          {/* Form Side */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
                <p className="text-xs text-gray-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Your message has been submitted. Our team will review your inquiry and get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", phone: "", message: "" });
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full bg-white/10 text-xs font-semibold text-white hover:bg-white/20 transition-all"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* 1. Name */}
                <div>
                  <label className="block text-xs font-mono font-semibold text-gray-300 uppercase tracking-wider mb-2">
                    Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* 2. Email */}
                <div>
                  <label className="block text-xs font-mono font-semibold text-gray-300 uppercase tracking-wider mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* 3. Phone Number */}
                <div>
                  <label className="block text-xs font-mono font-semibold text-gray-300 uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Your Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* 4. Message */}
                <div>
                  <label className="block text-xs font-mono font-semibold text-gray-300 uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Write your message or project requirements here..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-blue-500 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-blue-400 transition-colors flex items-center justify-center space-x-2 shadow-lg"
                >
                  <Send className="w-4 h-4 text-black" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Quick Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-6">
              <h3 className="text-lg font-bold text-white tracking-tight">Direct Inquiries</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                Submit your details through the form and founder Daniyal Chhipa will personally review your project inquiry.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3 text-xs text-gray-300">
                  <Clock className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white block font-mono">Fast Response Time</strong>
                    <span className="text-gray-400">All submissions reviewed within 15-30 minutes during working hours.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-xs text-gray-300">
                  <ShieldCheck className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white block font-mono">Strict Privacy</strong>
                    <span className="text-gray-400">Your details and messages are handled confidentially.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
