import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Play, Star, BookOpen, LineChart, Gamepad2, ArrowRight, CheckCircle2, Bot } from 'lucide-react';
import { useNews } from '../hooks/useNews';
import NewsCard from '../components/NewsCard';

const SERVICES = [
  {
    title: 'Analyses Financières',
    desc: 'Suivez le marché en temps réel et analysez vos investissements.',
    icon: <LineChart size={32} className="text-green-bright" />,
    path: '/analyses'
  },
  {
    title: 'Academy MOUSTAKBALI',
    desc: 'Apprenez la finance pas à pas grâce à nos cours interactifs et notre test de positionnement.',
    icon: <BookOpen size={32} className="text-gold" />,
    path: '/academy'
  },
  {
    title: 'Jeux Éducatifs',
    desc: 'Appliquez vos connaissances à travers des simulations de trading et des quiz.',
    icon: <Gamepad2 size={32} className="text-alert-red" />,
    path: '/gaming'
  },
  {
    title: 'Modèle IA Marocain',
    desc: 'Intégration d\'un modèle IA orienté spécifiquement à la culture et l\'économie marocaine.',
    icon: <Bot size={32} className="text-blue-400" />,
    path: '/dashboard'
  }
];

const Home = () => {
  const { articles, loading } = useNews('finance+maroc');

  return (
    <div className="min-h-screen pt-16 px-4 md:px-8 relative overflow-hidden">
      
      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center z-10 mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col space-y-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-green-main/30 bg-green-main/10 text-green-bright text-xs font-bold tracking-widest uppercase w-max">
            IA • FINANCE • MAROC
          </div>
          
          <h1 className="text-5xl md:text-6xl font-syne font-extrabold leading-tight text-white">
            Optimisez vos décisions financières avec <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-bright to-green-main">MOUSTAKBALI</span>
          </h1>
          
          <p className="text-text-muted text-lg md:text-xl leading-relaxed max-w-xl">
            AUREXIA combine finance quantitative, machine learning et analyse comportementale pour prédire les risques, simuler des scénarios et proposer des stratégies personnalisées.
          </p>

          <div className="flex items-center space-x-4 pt-2">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-bg-primary bg-bg-surface flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="avatar" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex text-gold">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-sm font-medium">Noté 5.0 / 3.2K+</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/analyses" className="px-6 py-3 bg-green-main hover:bg-green-mid text-white rounded-lg font-bold transition-all shadow-[0_0_20px_rgba(22,163,74,0.4)] flex items-center">
              NOS SOLUTIONS <ChevronRight size={18} className="ml-2" />
            </Link>
            <Link to="/dashboard" className="px-6 py-3 border border-border hover:border-green-main/50 bg-bg-surface hover:bg-bg-card text-white rounded-lg font-bold transition-all flex items-center">
              DÉCOUVRIR <Play size={16} fill="currentColor" className="ml-2 text-green-bright" />
            </Link>
          </div>
        </motion.div>

        {/* Right side animated orb */}
        <div className="relative h-[500px] flex items-center justify-center hidden lg:flex">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5],
              rotate: [0, 90, 0]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="absolute w-[400px] h-[400px] rounded-full bg-green-main blur-[120px] opacity-40 mix-blend-screen"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, type: "spring", bounce: 0.5 }}
            className="relative z-10 w-80 h-80 border border-green-main/30 rounded-full flex items-center justify-center bg-bg-surface/50 backdrop-blur-sm"
          >
            <div className="w-64 h-64 border border-green-bright/40 rounded-full flex items-center justify-center p-8">
              <img src="/logo/pnggg.png" alt="MOUSTAKBALI" className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(74,222,128,0.5)]" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* SERVICES SECTION */}
      <div className="max-w-7xl mx-auto py-16 border-t border-border">
        <h2 className="text-3xl md:text-4xl font-syne font-bold text-center mb-12">
          Nos <span className="text-green-bright">Services</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-bg-card border border-border rounded-2xl p-8 hover:border-green-main/50 transition-colors shadow-lg group flex flex-col"
            >
              <div className="bg-bg-surface w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-syne font-bold text-white mb-3">{service.title}</h3>
              <p className="text-text-muted mb-6 flex-grow">{service.desc}</p>
              <Link to={service.path} className="text-sm font-bold text-green-bright flex items-center hover:text-white transition-colors mt-auto">
                Découvrir <ArrowRight size={16} className="ml-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* EXPERT BANNER */}
      <div className="max-w-7xl mx-auto py-16 border-t border-border">
        <div className="bg-[#041a10] relative overflow-hidden rounded-3xl p-10 md:p-16 shadow-2xl flex flex-col md:flex-row items-center justify-between border border-green-900/30">
          
          {/* Geometrical background shapes */}
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="absolute right-[-10%] top-[-20%] w-96 h-96 bg-green-main rotate-45" />
            <div className="absolute right-[20%] top-[40%] w-64 h-64 bg-green-bright rotate-45" />
            <div className="absolute right-[40%] bottom-[-20%] w-80 h-80 bg-green-mid rotate-45" />
          </div>

          <div className="z-10 max-w-xl mb-8 md:mb-0">
            <h2 className="text-4xl md:text-5xl font-syne font-extrabold text-white mb-6 leading-tight">
              Parlez avec <br/>nos experts.
            </h2>
          </div>
          
          <div className="z-10 max-w-sm md:text-right border-l-4 md:border-l-0 md:border-r-4 border-green-main pl-6 md:pl-0 md:pr-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              Bénéficiez d'une consultation personnalisée avec nos experts financiers pour atteindre vos objectifs.
            </p>
          </div>
        </div>
      </div>

      {/* PRICING SECTION */}
      <div className="max-w-5xl mx-auto py-16 border-t border-border">
        <h2 className="text-3xl md:text-4xl font-syne font-bold text-center mb-16 uppercase tracking-wider">
          Prix <span className="text-green-bright">En Ligne</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 relative items-center">
          
          {/* ETUDIANT CARD */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* -50% Badge */}
            <div className="absolute -left-12 top-12 w-28 h-28 rounded-full bg-green-main/80 flex items-center justify-center -z-10 shadow-[0_0_30px_rgba(22,163,74,0.4)]">
              <span className="text-2xl font-bold text-white mr-4">-50%</span>
            </div>
            
            <div className="bg-bg-card border border-border rounded-2xl p-10 flex flex-col items-center shadow-xl">
              <h3 className="text-5xl font-syne font-bold text-white mb-2">349.99<span className="text-3xl">DH</span></h3>
              <p className="text-text-muted mb-10 text-lg">/mois</p>
              
              <div className="w-full space-y-6 mb-12">
                <div className="flex items-center space-x-4">
                  <CheckCircle2 size={24} className="text-green-bright flex-shrink-0" />
                  <span className="text-gray-300">Accès illimité</span>
                </div>
                <div className="flex items-center space-x-4">
                  <CheckCircle2 size={24} className="text-green-bright flex-shrink-0" />
                  <span className="text-gray-300">Accès aux Matériaux de Cours</span>
                </div>
                <div className="flex items-center space-x-4">
                  <CheckCircle2 size={24} className="text-green-bright flex-shrink-0" />
                  <span className="text-gray-300">Mentorat individuel</span>
                </div>
              </div>
              
              <Link 
                to="/register" 
                className="w-full py-4 bg-bg-surface hover:bg-green-main/20 text-white rounded-xl border border-border hover:border-green-main transition-colors text-center font-bold tracking-widest uppercase"
              >
                Etudiant
              </Link>
            </div>
          </motion.div>

          {/* SALARIE CARD */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gold/20 to-transparent blur-xl -z-10" />
            
            <div className="bg-bg-card border border-gold/50 rounded-2xl p-10 flex flex-col items-center shadow-[0_0_30px_rgba(251,191,36,0.15)] relative overflow-hidden">
              <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-gold to-yellow-200" />
              
              <h3 className="text-5xl font-syne font-bold text-white mb-2 mt-2">699.99<span className="text-3xl">DH</span></h3>
              <p className="text-text-muted mb-10 text-lg">/mois</p>
              
              <div className="w-full space-y-6 mb-12">
                <div className="flex items-center space-x-4">
                  <CheckCircle2 size={24} className="text-gold flex-shrink-0" />
                  <span className="text-gray-300">Accès illimité Premium</span>
                </div>
                <div className="flex items-center space-x-4">
                  <CheckCircle2 size={24} className="text-gold flex-shrink-0" />
                  <span className="text-gray-300">Accès aux Matériaux de Cours</span>
                </div>
                <div className="flex items-center space-x-4">
                  <CheckCircle2 size={24} className="text-gold flex-shrink-0" />
                  <span className="text-gray-300">Mentorat individuel Prioritaire</span>
                </div>
              </div>
              
              <Link 
                to="/register" 
                className="w-full py-4 bg-gold hover:bg-yellow-500 text-bg-primary rounded-xl transition-colors text-center font-bold tracking-widest uppercase shadow-lg"
              >
                Salarie
              </Link>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ACTUALITÉS FINANCIÈRES SECTION */}
      <div className="w-full bg-[#051c11] py-16 mt-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-syne font-bold mb-4 text-white">
                Actualités <span className="text-green-bright">Financières</span>
              </h2>
              <p className="text-gray-400">Les dernières tendances et actualités du marché marocain.</p>
            </div>
            <Link to="/analyses" className="hidden md:flex text-sm font-bold border border-green-main/30 text-white px-6 py-2 rounded hover:bg-green-main/20 transition-colors">
              Voir tout
            </Link>
          </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-bg-card animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.slice(0, 3).map((article, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <NewsCard article={article} />
              </motion.div>
            ))}
          </div>
        )}
        </div>
      </div>

    </div>
  );
};

export default Home;
