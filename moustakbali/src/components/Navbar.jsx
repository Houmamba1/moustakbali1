import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Home, PieChart, BookOpen, Gamepad2, Award, LogOut, Ticket } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { getStorageItem } from '../utils/storage';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isLoggedIn, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [userPoints, setUserPoints] = useState(0);

  // Mettre à jour les points affichés
  useEffect(() => {
    const fetchPoints = () => {
      if (user) {
        const storedPoints = getStorageItem(`mb_points_${user.id}`, { points_total: 0 });
        setUserPoints(storedPoints.points_total);
      }
    };
    
    fetchPoints();
    
    // Écouter les mises à jour personnalisées des points
    window.addEventListener('pointsUpdated', fetchPoints);
    return () => window.removeEventListener('pointsUpdated', fetchPoints);
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-bg-card border-b border-border z-50 relative sticky top-0 shadow-md">
      <Link to="/" className="flex items-center space-x-2">
        <div className="w-12 h-12 flex items-center justify-center">
          <img src="/logo/pnggg.png" alt="MOUSTAKBALI Logo" className="w-full h-full object-contain drop-shadow-md" />
        </div>
        <div className="flex flex-col">
          <span className="font-syne font-bold text-xl leading-none">MOUSTAKBALI</span>
          <span className="text-[10px] text-green-bright tracking-widest uppercase">Financial Education</span>
        </div>
      </Link>

      {/* DESKTOP NAV */}
      <div className="hidden md:flex items-center space-x-8">
        <Link to="/dashboard" className="flex items-center space-x-2 font-bold hover:text-green-main transition-colors">
          <Home size={18} /><span>Dashboard</span>
        </Link>
        <Link to="/analyses" className="flex items-center space-x-2 font-bold hover:text-green-main transition-colors">
          <PieChart size={18} /><span>Analyses</span>
        </Link>
        <Link to="/academy" className="flex items-center space-x-2 font-bold hover:text-green-main transition-colors">
          <BookOpen size={18} /><span>Academy</span>
        </Link>
        <Link to="/gaming" className="flex items-center space-x-2 font-bold hover:text-green-main transition-colors">
          <Gamepad2 size={18} /><span>Jeux</span>
        </Link>
        <Link to="/gamification" className="flex items-center space-x-2 font-bold hover:text-green-main transition-colors">
          <Award size={18} /><span>Défis</span>
        </Link>
      </div>

      <div className="hidden md:flex items-center space-x-4">
        {isLoggedIn ? (
          <>
            <Link 
              to="/gamification" 
              className="flex items-center bg-gold/10 border border-gold/30 px-3 py-1.5 rounded-lg hover:bg-gold/20 transition-colors group"
              title="Vos points (Boutique de récompenses)"
            >
              <Ticket size={18} className="text-gold mr-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-gold">{userPoints} pts</span>
            </Link>
            <div className="flex items-center space-x-2 text-sm font-bold bg-bg-surface px-4 py-2 rounded-lg border border-border">
              <div className="w-6 h-6 rounded-full bg-green-main flex items-center justify-center text-white">
                {user?.fullName?.charAt(0).toUpperCase()}
              </div>
              <span className="max-w-[100px] truncate">{user?.fullName}</span>
            </div>
            <button onClick={handleLogout} className="text-gray-400 hover:text-alert-red transition-colors p-2" title="Déconnexion">
              <LogOut size={20} />
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="font-bold hover:text-green-bright transition-colors">Connexion</Link>
            <Link to="/register" className="px-6 py-2 bg-green-main hover:bg-green-mid text-white rounded-lg font-bold transition-all shadow-[0_0_15px_rgba(22,163,74,0.3)]">
              S'inscrire
            </Link>
          </>
        )}
      </div>

      {/* MOBILE MENU TOGGLE */}
      <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* MOBILE NAV DROPDOWN */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-bg-card border-b border-border flex flex-col p-4 shadow-xl md:hidden z-50">
          {isLoggedIn && (
            <div className="flex items-center justify-between p-4 mb-4 bg-bg-surface rounded-lg border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-green-main flex items-center justify-center text-white font-bold text-lg">
                  {user?.fullName?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold">{user?.fullName}</p>
                  <Link to="/gamification" className="text-gold font-bold text-sm flex items-center mt-1">
                    <Ticket size={14} className="mr-1" /> {userPoints} pts
                  </Link>
                </div>
              </div>
              <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-alert-red rounded-lg border border-border hover:border-alert-red/30">
                <LogOut size={20} />
              </button>
            </div>
          )}
          
          <Link to="/dashboard" onClick={() => setIsOpen(false)} className="py-3 border-b border-border font-bold">Dashboard</Link>
          <Link to="/analyses" onClick={() => setIsOpen(false)} className="py-3 border-b border-border font-bold">Analyses</Link>
          <Link to="/academy" onClick={() => setIsOpen(false)} className="py-3 border-b border-border font-bold">Academy</Link>
          <Link to="/gaming" onClick={() => setIsOpen(false)} className="py-3 border-b border-border font-bold">Jeux</Link>
          <Link to="/gamification" onClick={() => setIsOpen(false)} className="py-3 border-b border-border font-bold">Défis & Récompenses</Link>
          
          {!isLoggedIn && (
            <div className="flex flex-col space-y-3 mt-4">
              <Link to="/login" onClick={() => setIsOpen(false)} className="py-3 text-center border border-border rounded-lg font-bold">Connexion</Link>
              <Link to="/register" onClick={() => setIsOpen(false)} className="py-3 text-center bg-green-main text-white rounded-lg font-bold">S'inscrire</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
