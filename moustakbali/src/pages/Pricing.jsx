import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  return (
    <div className="min-h-[90vh] py-16 px-4 md:px-8 max-w-7xl mx-auto relative">
      
      {/* BACKGROUND ELEMENTS */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-main/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="text-center mb-16 relative z-10">
        <h1 className="text-4xl md:text-6xl font-syne font-black text-white mb-6">
          Investissez dans votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-main to-green-bright">Avenir</span>
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto">
          Choisissez le plan qui correspond à vos besoins et commencez à optimiser vos finances avec AUREXIA IA.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 max-w-4xl mx-auto relative z-10">
        
        {/* ÉTUDIANT */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 bg-bg-card border border-green-main/30 rounded-2xl p-8 relative shadow-2xl overflow-hidden flex flex-col"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-green-main" />
          
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-syne font-bold text-white">ÉTUDIANT</h2>
            <span className="bg-green-main/20 text-green-bright text-xs font-bold px-3 py-1 rounded-full border border-green-main/30">
              -50%
            </span>
          </div>
          
          <div className="mb-8">
            <span className="text-4xl font-black text-white">349.99</span>
            <span className="text-text-muted"> DH/mois</span>
          </div>
          
          <ul className="space-y-4 mb-8 flex-1">
            {[
              "Accès complet à la plateforme",
              "Analyses de base",
              "Academy niveau Débutant/Intermédiaire",
              "Simulateurs de jeux basiques",
              "Support communautaire"
            ].map((feature, i) => (
              <li key={i} className="flex items-start">
                <Check size={20} className="text-green-bright mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>
          
          <Link 
            to="/register"
            className="w-full py-3 bg-bg-surface hover:bg-green-main/20 text-white font-bold rounded-lg border border-border hover:border-green-main/50 transition-all flex items-center justify-center mt-auto"
          >
            S'inscrire
          </Link>
        </motion.div>

        {/* SALARIÉ */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 bg-gradient-to-b from-bg-surface to-bg-card border border-green-main shadow-[0_0_30px_rgba(22,163,74,0.15)] rounded-2xl p-8 relative overflow-hidden flex flex-col transform md:-translate-y-4"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-bright to-green-main" />
          <div className="absolute -top-4 -right-4 text-green-main/10">
            <Star size={100} fill="currentColor" />
          </div>
          
          <div className="mb-4">
            <h2 className="text-2xl font-syne font-bold text-white">SALARIÉ</h2>
          </div>
          
          <div className="mb-8">
            <span className="text-4xl font-black text-white">699.99</span>
            <span className="text-text-muted"> DH/mois</span>
          </div>
          
          <ul className="space-y-4 mb-8 flex-1">
            {[
              "Accès complet à la plateforme",
              "Analyses avancées en temps réel",
              "Academy tous niveaux (Expert inclus)",
              "Tous les simulateurs de jeux (Pro)",
              "Conseils IA personnalisés",
              "Support prioritaire 24/7"
            ].map((feature, i) => (
              <li key={i} className="flex items-start">
                <Check size={20} className="text-green-bright mr-3 flex-shrink-0" />
                <span className="text-sm text-white font-medium">{feature}</span>
              </li>
            ))}
          </ul>
          
          <Link 
            to="/register"
            className="w-full py-3 bg-green-main hover:bg-green-mid text-white font-bold rounded-lg shadow-[0_0_15px_rgba(22,163,74,0.3)] transition-all flex items-center justify-center mt-auto"
          >
            S'inscrire
          </Link>
        </motion.div>
        
      </div>
    </div>
  );
};

export default Pricing;
