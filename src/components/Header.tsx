/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../lib/state.tsx';
import { Briefcase, Bell, User as UserIcon, LogOut, RefreshCw, Layers, ShieldCheck, Menu, X } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser, login, signup, logout, notifications, markNotificationAsRead } = useAppState();
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const userNotifs = notifications.filter(n => n.userId === currentUser?.id);
  const unreadNotifs = userNotifs.filter(n => !n.isRead);

  // High quality switcher logic
  const handleQuickSwitch = (role: 'candidate' | 'recruiter') => {
    if (role === 'candidate') {
      login('sophian.alami@gmail.com', 'candidate');
      setActiveTab('candidate_profile');
    } else {
      login('recruteur@optimatech.io', 'recruiter');
      setActiveTab('rh_dashboard');
    }
  };

  const navLinks = [
    { id: 'home', label: 'Accueil' },
    { id: 'jobs', label: "Offres d'emploi" },
    { id: 'about', label: 'À propos' },
    { id: 'contact', label: 'Contact' }
  ];

  const candidateLinks = [
    { id: 'candidate_profile', label: 'Mon Profil CV' },
    { id: 'candidate_applications', label: 'Mes Candidatures' }
  ];

  const recruiterLinks = [
    { id: 'rh_dashboard', label: 'Tableau de bord RH' },
    { id: 'rh_jobs', label: 'Gestion des Offres' },
    { id: 'rh_candidates', label: 'Gestion des Candidats' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md border-b border-slate-800">
      {/* Demo Switch Toolbar */}
      <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 flex flex-wrap justify-between items-center gap-2 border-b border-slate-850">
        <div className="flex items-center gap-1.5 font-sans font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
          <span className="text-slate-400 font-semibold uppercase font-mono tracking-wider text-[11px]">Mode Évaluation Active :</span> 
          Visualisez instantanément les deux rôles de la plateforme.
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-500">Basculer le profil :</span>
          <div className="inline-flex rounded-md shadow-xs">
            <button
              onClick={() => handleQuickSwitch('candidate')}
              className={`px-2.5 py-1 text-[11px] font-medium border border-slate-700 rounded-l-md cursor-pointer transition ${
                currentUser?.role === 'candidate'
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Candidat (Sophian)
            </button>
            <button
              onClick={() => handleQuickSwitch('recruiter')}
              className={`px-2.5 py-1 text-[11px] font-medium border-t border-b border-r border-slate-700 rounded-r-md cursor-pointer transition ${
                currentUser?.role === 'recruiter'
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Recruteur (Marc)
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2.5 text-xl font-bold cursor-pointer text-indigo-400 font-sans tracking-tight focus:outline-hidden"
            >
              <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/10">
                <Briefcase size={20} />
              </div>
              <span className="text-white hover:text-indigo-200 transition">Recruit<span className="text-indigo-400">Hub</span></span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition duration-150 cursor-pointer ${
                    activeTab === link.id
                      ? 'bg-slate-800 text-white font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              {/* Connected role specific desktop links */}
              {currentUser && (
                <>
                  <span className="h-4 w-px bg-slate-755 mx-2" />
                  {(currentUser.role === 'candidate' ? candidateLinks : recruiterLinks).map(link => (
                    <button
                      key={link.id}
                      onClick={() => {
                        setActiveTab(link.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition duration-150 cursor-pointer ${
                        activeTab === link.id
                          ? 'bg-indigo-600/20 text-indigo-400 font-semibold border-b-2 border-indigo-500'
                          : 'text-slate-300 hover:text-indigo-300 hover:bg-slate-800/60'
                      }`}
                    >
                      {link.label}
                    </button>
                  ))}
                </>
              )}
            </nav>
          </div>

          {/* Right Action panel */}
          <div className="hidden md:flex items-center space-x-4">
            {currentUser ? (
              <>
                {/* Notifs block */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-1.5 text-slate-300 hover:text-white rounded-full hover:bg-slate-800 cursor-pointer relative transition"
                    title="Notifications"
                  >
                    <Bell size={20} />
                    {unreadNotifs.length > 0 && (
                      <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white bg-rose-500 rounded-full select-none animate-bounce">
                        {unreadNotifs.length}
                      </span>
                    )}
                  </button>

                  {/* Notif Dropdown */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-3 w-80 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-100 py-1 z-50">
                      <div className="px-4 py-2 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-xl">
                        <span className="font-semibold text-xs text-slate-700 uppercase tracking-wider font-mono">Notifications</span>
                        <span className="text-[10px] text-slate-400 font-medium bg-slate-200 px-2 py-0.5 rounded-full">
                          {userNotifs.length} au total
                        </span>
                      </div>
                      <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                        {userNotifs.length === 0 ? (
                          <div className="p-4 text-center text-xs text-slate-400 font-sans">
                            Aucune notification pour le moment.
                          </div>
                        ) : (
                          userNotifs.map(notif => (
                            <div
                              key={notif.id}
                              onClick={() => markNotificationAsRead(notif.id)}
                              className={`p-3.5 hover:bg-slate-50 transition cursor-pointer text-left ${
                                !notif.isRead ? 'bg-indigo-50/40 border-l-2 border-indigo-500' : ''
                              }`}
                            >
                              <div className="flex justify-between items-start">
                                <p className="text-xs font-bold text-slate-800">{notif.title}</p>
                                {!notif.isRead && (
                                  <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                                )}
                              </div>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                              <p className="text-[9px] text-slate-400 mt-1.5 font-mono">
                                {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Account info */}
                <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
                  <div className="text-right">
                    <p className="text-xs font-semibold text-slate-200 leading-none">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-semibold font-mono tracking-wider">
                      {currentUser.role === 'candidate' ? '💼 Candidat' : '🏢 Recruteur'}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-inner ring-2 ring-slate-800">
                    {currentUser.name.charAt(0)}
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setActiveTab('home');
                    }}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-850 cursor-pointer transition"
                    title="Se déconnecter"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveTab('login')}
                  className="text-slate-300 hover:text-white text-sm font-medium transition cursor-pointer px-3 py-1.5 rounded-md"
                >
                  Connexion
                </button>
                <button
                  onClick={() => setActiveTab('signup')}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold py-1.5 px-4 rounded-lg shadow-lg cursor-pointer transition"
                >
                  S'inscrire
                </button>
              </div>
            )}
          </div>

          {/* Hamburger Menu on Mobile */}
          <div className="md:hidden flex items-center gap-3">
            {currentUser && (
              <button
                onClick={() => {
                  setActiveTab(currentUser.role === 'candidate' ? 'candidate_applications' : 'rh_dashboard');
                }}
                className="p-1 text-slate-300 hover:text-white relative"
              >
                <Bell size={20} />
                {unreadNotifs.length > 0 && (
                  <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full inline-block animate-ping" />
                )}
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-2 text-left shadow-inner">
          <div className="space-y-1 pb-3 border-b border-slate-800">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  activeTab === link.id
                    ? 'bg-slate-800 text-white font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {currentUser ? (
            <div className="pt-2 space-y-1">
              <p className="px-3 text-xs text-slate-500 font-mono uppercase font-bold tracking-wider mb-2">Mon Espace ({currentUser.role === 'candidate' ? 'Candidat' : 'Recruteur'})</p>
              {(currentUser.role === 'candidate' ? candidateLinks : recruiterLinks).map(link => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    activeTab === link.id
                      ? 'bg-indigo-600/30 text-white font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-850 px-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-200">{currentUser.name}</p>
                  <p className="text-[11px] text-indigo-400 truncate">{currentUser.email}</p>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setActiveTab('home');
                    setMobileMenuOpen(false);
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-xs text-rose-400 py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer transition"
                >
                  <LogOut size={14} /> Déconnexion
                </button>
              </div>
            </div>
          ) : (
            <div className="pt-4 flex flex-col gap-2">
              <button
                onClick={() => {
                  setActiveTab('login');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-slate-800 hover:bg-slate-750 text-white text-center py-2.5 rounded-lg font-semibold cursor-pointer transition"
              >
                Se connecter
              </button>
              <button
                onClick={() => {
                  setActiveTab('signup');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-center py-2.5 rounded-lg font-semibold cursor-pointer transition"
              >
                Créer un compte
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
