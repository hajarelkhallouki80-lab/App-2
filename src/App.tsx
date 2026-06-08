/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AppStateProvider, useAppState } from './lib/state.tsx';
import { Header } from './components/Header.tsx';
import { Home, About, Contact, Login, Signup } from './components/Pages.tsx';
import { JobList } from './components/JobList.tsx';
import { CandidateProfile } from './components/CandidateProfile.tsx';
import { CandidateApplications } from './components/CandidateApplications.tsx';
import { RecruiterDashboard } from './components/RecruiterDashboard.tsx';
import { RecruiterJobs } from './components/RecruiterJobs.tsx';
import { RecruiterCandidates } from './components/RecruiterCandidates.tsx';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, Shield, Sparkles } from 'lucide-react';

function NavigationRouter() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const { currentUser, login } = useAppState();

  // Pre-login default demo profile on startup to make testing beautiful!
  useEffect(() => {
    if (!currentUser) {
      // Pre-authenticate Candidate Sophian on cold start so the platform is immediately interactive!
      login('sophian.alami@gmail.com', 'candidate');
    }
  }, [currentUser]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} setSelectedJobId={setSelectedJobId} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login setActiveTab={setActiveTab} />;
      case 'signup':
        return <Signup setActiveTab={setActiveTab} />;
      case 'jobs':
        return (
          <JobList
            setActiveTab={setActiveTab}
            selectedJobId={selectedJobId}
            setSelectedJobId={setSelectedJobId}
          />
        );
      case 'candidate_profile':
        return <CandidateProfile />;
      case 'candidate_applications':
        return <CandidateApplications />;
      case 'rh_dashboard':
        return <RecruiterDashboard setActiveTab={setActiveTab} />;
      case 'rh_jobs':
        return <RecruiterJobs />;
      case 'rh_candidates':
        return <RecruiterCandidates />;
      default:
        return <Home setActiveTab={setActiveTab} setSelectedJobId={setSelectedJobId} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-indigo-600 selection:text-white antialiased">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern Professional Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-4">
              <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Briefcase size={16} />
              </span>
              <span>RecruitHub</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              La passerelle d'excellence unissant talents français de l'informatique, de la RSE et du marketing aux entreprises innovantes.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider mb-4">Espaces Utilisateurs</h4>
            <div className="flex flex-col gap-2.5 text-xs">
              <button onClick={() => { setActiveTab('jobs'); }} className="text-left text-slate-400 hover:text-white transition cursor-pointer">Recherche d'Emplois</button>
              <button onClick={() => { setActiveTab('candidate_profile'); }} className="text-left text-slate-400 hover:text-white transition cursor-pointer">Mon Espace CV Candidat</button>
              <button onClick={() => { setActiveTab('rh_dashboard'); }} className="text-left text-slate-400 hover:text-white transition cursor-pointer">Tableau de bord Recruteur</button>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider mb-4">Informations</h4>
            <div className="flex flex-col gap-2.5 text-xs">
              <button onClick={() => setActiveTab('about')} className="text-left text-slate-400 hover:text-white transition cursor-pointer">Notre Manifeste RSE</button>
              <button onClick={() => setActiveTab('contact')} className="text-left text-slate-400 hover:text-white transition cursor-pointer">Contacter l'Assistance</button>
              <p className="text-[10px] text-slate-500 pt-3 flex items-center gap-1.5"><Shield size={12} /> Données de recrutement certifiées conforme RGPD</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} RecruitHub SAS. Tous droits réservés.</p>
          <p className="hidden sm:block">Fait en France avec précision 🇫🇷</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <NavigationRouter />
    </AppStateProvider>
  );
}

