import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, TrendingUp, Building2, Target, X, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { getStorageItem, setStorageItem } from '../utils/storage';

const GAMES = [
  {
    id: 'quiz',
    title: 'FINANCE QUIZ',
    icon: <Target size={48} className="text-alert-red" />,
    desc: 'Testez vos connaissances financières rapidement et gagnez des points pour débloquer des récompenses.',
  },
  {
    id: 'trading',
    title: 'TRADING SIMULATOR',
    icon: <TrendingUp size={48} className="text-green-bright" />,
    desc: 'Simulateur de trading à venir. Testez vos stratégies sans risque très prochainement.',
    disabled: true
  },
  {
    id: 'simcity',
    title: 'BUDGET MANAGER',
    icon: <Building2 size={48} className="text-gold" />,
    desc: 'Gérez le budget d\'une ville entière. Prenez des décisions d\'investissement (Prochainement).',
    disabled: true
  }
];

const QUIZ_QUESTIONS = [
  { q: "L'intérêt composé c'est :", options: ["Des intérêts calculés uniquement sur le capital", "Des intérêts calculés sur le capital et les intérêts passés", "Une taxe bancaire"], a: 1 },
  { q: "Un actif financier liquide est :", options: ["Difficile à vendre", "Facilement convertible en cash", "Une cryptomonnaie uniquement"], a: 1 },
  { q: "Le but de la diversification est de :", options: ["Maximiser les risques", "Réduire les risques", "Payer moins d'impôts"], a: 1 },
];

const Gaming = () => {
  const { user } = useContext(AuthContext);
  const [activeGame, setActiveGame] = useState(null);
  const [quizState, setQuizState] = useState({ qIndex: 0, score: 0, finished: false });

  const handleQuizAnswer = (idx) => {
    const isCorrect = idx === QUIZ_QUESTIONS[quizState.qIndex].a;
    const newScore = isCorrect ? quizState.score + 50 : quizState.score;
    
    if (isCorrect) toast.success('+50 Points !');
    else toast.error('Mauvaise réponse !');

    if (quizState.qIndex < QUIZ_QUESTIONS.length - 1) {
      setQuizState({ ...quizState, qIndex: quizState.qIndex + 1, score: newScore });
    } else {
      setQuizState({ ...quizState, finished: true, score: newScore });
      
      // Save points to localStorage
      if (user && newScore > 0) {
        const pointsData = getStorageItem(`mb_points_${user.id}`, { points_total: 0, points_mois: 0, niveau: 'BRONZE' });
        const newTotal = pointsData.points_total + newScore;
        setStorageItem(`mb_points_${user.id}`, { ...pointsData, points_total: newTotal, points_mois: pointsData.points_mois + newScore });
        window.dispatchEvent(new Event('pointsUpdated'));
      }
    }
  };

  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center py-16 px-4 md:px-8 relative overflow-hidden">
      
      {/* BACKGROUND ELEMENTS */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-main/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10 mb-16"
      >
        <div className="inline-flex items-center justify-center p-3 bg-bg-surface border border-border rounded-2xl mb-6 shadow-lg">
          <Gamepad2 size={32} className="text-green-bright" />
        </div>
        <h1 className="text-5xl md:text-7xl font-syne font-black text-white leading-tight">
          LIBÉREZ VOTRE<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-main to-green-bright">AVENTURE GAMING</span>
        </h1>
        <p className="mt-6 text-xl font-bold text-gold tracking-widest uppercase">
          EXPLOREZ LE PLAISIR SANS LIMITES!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl z-10">
        {GAMES.map((game, idx) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
            whileHover={!game.disabled ? { y: -10, scale: 1.02 } : {}}
            className={`bg-bg-card border border-border rounded-2xl p-8 flex flex-col items-center text-center shadow-xl relative overflow-hidden group ${game.disabled ? 'opacity-70' : 'hover:border-green-main/50 cursor-pointer'}`}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-surface/50 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="mb-6 relative z-10 bg-bg-surface p-6 rounded-full border border-border group-hover:border-green-main/30 transition-colors">
              {game.icon}
            </div>
            
            <h3 className="text-2xl font-syne font-bold text-white mb-4 relative z-10">
              {game.title}
            </h3>
            
            <p className="text-text-muted mb-8 relative z-10 flex-grow">
              {game.desc}
            </p>
            
            <button 
              onClick={() => !game.disabled && setActiveGame(game.id)}
              disabled={game.disabled}
              className={`w-full py-3 font-bold rounded-lg relative z-10 transition-colors ${game.disabled ? 'bg-bg-surface text-gray-500 cursor-not-allowed' : 'bg-bg-surface border border-border group-hover:border-green-main text-white'}`}
            >
              {game.disabled ? 'BIENTÔT' : 'JOUER MAINTENANT'}
            </button>
          </motion.div>
        ))}
      </div>

      {/* QUIZ MODAL */}
      <AnimatePresence>
        {activeGame === 'quiz' && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-bg-card border border-border rounded-2xl p-8 max-w-lg w-full relative"
            >
              <button 
                onClick={() => { setActiveGame(null); setQuizState({ qIndex: 0, score: 0, finished: false }); }} 
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
              
              {!quizState.finished ? (
                <>
                  <div className="mb-8">
                    <span className="text-sm font-bold text-green-bright mb-2 block">Question {quizState.qIndex + 1}/{QUIZ_QUESTIONS.length}</span>
                    <h3 className="text-xl font-syne font-bold text-white">
                      {QUIZ_QUESTIONS[quizState.qIndex].q}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {QUIZ_QUESTIONS[quizState.qIndex].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuizAnswer(idx)}
                        className="w-full text-left p-4 rounded-lg border border-border bg-bg-surface hover:border-green-main hover:bg-green-main/10 transition-colors text-sm"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-main/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} className="text-green-bright" />
                  </div>
                  <h3 className="text-3xl font-syne font-bold text-white mb-2">Quiz Terminé !</h3>
                  <p className="text-text-muted mb-6">Vous avez gagné un total de :</p>
                  <p className="text-5xl font-black text-gold mb-8">{quizState.score} Pts</p>
                  
                  <button 
                    onClick={() => { setActiveGame(null); setQuizState({ qIndex: 0, score: 0, finished: false }); }} 
                    className="w-full py-3 bg-green-main hover:bg-green-mid text-white font-bold rounded-lg shadow-lg"
                  >
                    Récupérer mes points
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Gaming;
