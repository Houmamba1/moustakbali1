import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { getStorageItem, setStorageItem } from '../utils/storage';
import toast from 'react-hot-toast';
import { User, Mail, MessageSquare, Play } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate
    if (!formData.nom || !formData.email || !formData.message) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    // Save to localStorage
    const contacts = getStorageItem('mb_contacts', []);
    contacts.push({ ...formData, date: new Date().toISOString() });
    setStorageItem('mb_contacts', contacts);

    // Reset and notify
    toast.success("Message envoyé ✓");
    setFormData({ nom: '', email: '', message: '' });
  };

  return (
    <div className="min-h-[85vh] py-16 px-4 md:px-8 max-w-7xl mx-auto flex items-center">
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        
        {/* TEXT & DECORATION */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-green-main/10 rounded-full blur-3xl pointer-events-none" />
          
          <h1 className="text-5xl md:text-7xl font-syne font-black text-white mb-6 leading-tight">
            Parlez avec nos<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-main to-green-bright">experts.</span>
          </h1>
          <p className="text-lg text-text-muted mb-12 max-w-md">
            Une question sur la plateforme ? Besoin d'un accompagnement personnalisé ? Notre équipe est là pour vous aider.
          </p>

          {/* Geometric SVG Decoration */}
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="hidden md:block absolute -bottom-20 right-10 opacity-20 animate-pulse">
            <path d="M100 0L200 100L100 200L0 100L100 0Z" fill="#16a34a"/>
            <circle cx="100" cy="100" r="40" fill="#041a0e"/>
            <circle cx="100" cy="100" r="20" fill="#4ade80"/>
          </svg>
        </motion.div>

        {/* FORM */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-bg-card border border-border rounded-2xl p-8 shadow-2xl relative z-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Nom</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input 
                  type="text" 
                  value={formData.nom}
                  onChange={e => setFormData({...formData, nom: e.target.value})}
                  className="w-full bg-bg-surface border border-border rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-main transition-colors"
                  placeholder="Votre nom"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-bg-surface border border-border rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-main transition-colors"
                  placeholder="vous@exemple.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Message</label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-4 text-gray-500" size={20} />
                <textarea 
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-bg-surface border border-border rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-main transition-colors h-32 resize-none"
                  placeholder="Comment pouvons-nous vous aider ?"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-green-main hover:bg-green-mid text-white font-bold py-4 rounded-lg flex items-center justify-center transition-all shadow-[0_0_15px_rgba(22,163,74,0.3)] mt-4"
            >
              PRENDRE UN RENDEZ-VOUS <Play size={16} fill="currentColor" className="ml-2" />
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
