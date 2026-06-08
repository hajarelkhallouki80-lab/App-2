/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../lib/state.tsx';
import { Briefcase, ArrowRight, Shield, Globe, Users, HelpCircle, Mail, MapPin, Phone, CheckCircle, Sparkles, LogIn, UserPlus } from 'lucide-react';

/* ==========================================================================
   PAGE: ACCUEIL (HOME)
   ========================================================================== */
interface HomeProps {
  setActiveTab: (tab: string) => void;
  setSelectedJobId: (id: string | null) => void;
}

export const Home: React.FC<HomeProps> = ({ setActiveTab, setSelectedJobId }) => {
  const { jobs } = useAppState();

  const handleQuickJobClick = (jobId: string) => {
    setSelectedJobId(jobId);
    setActiveTab('jobs');
  };

  return (
    <div className="font-sans text-left">
      {/* Hero Banner Grid layout */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-16 md:py-24">
        {/* Abstract graphic accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-indigo-500/20 text-indigo-300 text-xs font-bold font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-500/20 mb-6">
              <Sparkles size={12} /> Connecter l'humain à l'opportunité
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight md:leading-none">
              Recrutez les meilleurs.<br />
              <span className="text-indigo-400">Postulez avec clarté.</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base mt-6 max-w-lg leading-relaxed font-medium">
              Plateforme moderne unissant chercheurs d'emploi qualifiés et entreprises d'exception. Inspiré d'Indeed, Welcome to the Jungle et LinkedIn.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => setActiveTab('jobs')}
                className="bg-indigo-600 hover:bg-slate-950 text-white font-semibold py-3 px-8 rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 cursor-pointer transition flex items-center gap-2 text-sm"
              >
                Parcourir les offres <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setActiveTab('signup')}
                className="bg-slate-850 hover:bg-slate-800 text-white font-semibold py-3 px-8 rounded-xl border border-slate-750 cursor-pointer transition text-sm"
              >
                Créer un compte
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-slate-800 font-mono">
              <div>
                <p className="text-xl md:text-2xl font-black text-white">450+</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Entreprises Recruteuses</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-black text-white">12k+</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Candidats Actifs</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-black text-indigo-400">98%</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Satisfaction Recruté</p>
              </div>
            </div>
          </div>

          {/* Quick interactive search widget simulation preview card */}
          <div className="bg-slate-950/40 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-xs shadow-2xl relative">
            <span className="absolute -top-3 -right-3 bg-emerald-500 text-slate-950 font-mono font-bold text-[9px] uppercase px-2.5 py-1 rounded-full shadow-lg">
              Live Feed
            </span>
            <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-widest text-left mb-4 flex items-center gap-2">
              📂 Quelques opportunités chaudes de l'entreprise :
            </h3>

            <div className="space-y-4">
              {jobs.slice(0, 3).map((job) => (
                <div
                  key={job.id}
                  onClick={() => handleQuickJobClick(job.id)}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-left cursor-pointer transition hover:border-indigo-500/50 hover:bg-slate-900/80"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{job.companyLogo}</span>
                      <span className="text-[11px] font-bold text-slate-300">{job.companyName}</span>
                    </div>
                    <span className="bg-indigo-600/30 text-indigo-300 font-mono text-[9px] font-bold px-2 py-0.5 rounded-full">{job.contractType}</span>
                  </div>
                  <h4 className="text-xs font-bold text-white mt-2 mb-1">{job.title}</h4>
                  <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1 mt-1.5"><MapPin size={10} /> {job.location}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveTab('jobs')}
              className="w-full bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 text-xs font-bold py-3 px-4 rounded-xl mt-6 transition flex items-center justify-center gap-1 cursor-pointer"
            >
              Afficher toutes les offres d'emploi ({jobs.length})
            </button>
          </div>
        </div>
      </section>

      {/* Role redirection sections */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">Deux Espaces Dédiés à Votre Succès</h2>
            <p className="text-sm text-slate-500 mt-2 font-medium">Bénéficiez d'interfaces conçues scientifiquement pour optimiser vos parcours.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Candidate block */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 text-left shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xl mb-6">
                  💼
                </div>
                <h3 className="text-lg font-bold text-slate-900">Espace Candidat Chercheur d'Emploi</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-2.5 font-medium">
                  Remplissez votre dossier profil CV, enregistrez vos diplômes et postulez en un clic. Suivez votre flux d'acceptation en temps réel grâce à notre tableau de suivi.
                </p>
                <ul className="mt-5 space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">✅ Création simplifiée de CV Portfolio</li>
                  <li className="flex items-center gap-2">✅ Recherche avancée multi-critères</li>
                  <li className="flex items-center gap-2">✅ Alertes instantanées de révision</li>
                </ul>
              </div>
              <button
                onClick={() => setActiveTab('signup')}
                className="mt-8 bg-indigo-600 hover:bg-slate-900 text-white font-semibold py-2.5 px-6 rounded-xl text-xs transition duration-150 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Créer mon compte Candidat <ArrowRight size={14} />
              </button>
            </div>

            {/* Recruiter block */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 text-left shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-emerald-600 flex items-center justify-center font-bold text-xl mb-6">
                  🏢
                </div>
                <h3 className="text-lg font-bold text-slate-900">Espace Recruteur / Directeur RH</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-2.5 font-semibold">
                  Publiez vos offres de travail, gérez l'état d'avancement des dossiers reçus (Reçue, Analyse, Entretien, Acceptée) et consultez l'historique détaillé des talents.
                </p>
                <ul className="mt-5 space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">✅ Tableau de bord analytique complet</li>
                  <li className="flex items-center gap-2">✅ Changement de statut synchronisé par mail</li>
                  <li className="flex items-center gap-2">✅ Gestion de la visibilité des fiches</li>
                </ul>
              </div>
              <button
                onClick={() => setActiveTab('signup')}
                className="mt-8 bg-slate-900 hover:bg-indigo-600 text-white font-semibold py-2.5 px-6 rounded-xl text-xs transition duration-150 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Accéder au portail Entreprise <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ==========================================================================
   PAGE: À PROPOS (ABOUT)
   ========================================================================== */
export const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-left font-sans">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-indigo-600 font-bold uppercase text-[10px] tracking-widest font-mono">Notre Manifeste</span>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-2 tracking-tight">Transformer le Recrutement par la Clarté</h2>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed font-semibold">
          RecruitHub est né d'une conviction simple : connecter entreprises et humains doit être fluide, direct et dépourvu de frictions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
            <Shield size={20} />
          </div>
          <h3 className="text-sm font-bold text-slate-950">Intégrité & Sécurité</h3>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Vos coordonnées personnelles et vos CVs sont protégés. Nous garantissons la neutralité des candidatures.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
            <Globe size={20} />
          </div>
          <h3 className="text-sm font-bold text-slate-950">Responsabilité RSE</h3>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Nous favorisons les processus transparents d'embauche et encourageons les entreprises à communiquer sur leur impact écologique.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
            <Users size={20} />
          </div>
          <h3 className="text-sm font-bold text-slate-950">Synergie Digitale</h3>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Des fiches descriptives complètes basées sur les retours d'expériences de Welcome to the Jungle.
          </p>
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-md md:text-lg font-black tracking-tight">Prêt à entamer une nouvelle étape ?</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-md">Que vous soyez recruteur en pleine croissance ou candidat à l'écoute d'un nouveau défi.</p>
        </div>
        <button
          onClick={() => document.getElementById('jobs')?.click()}
          className="bg-indigo-650 hover:bg-indigo-500 text-white font-bold py-2.5 px-6 rounded-xl text-xs cursor-pointer shadow-md transition"
        >
          Découvrir les opportunités
        </button>
      </div>
    </div>
  );
};

/* ==========================================================================
   PAGE: CONTACT
   ========================================================================== */
export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Offres d\'emploi');
  const [message, setMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setShowSuccess(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setShowSuccess(false), 3500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-left font-sans">
      
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-indigo-600 font-bold uppercase text-[10px] tracking-widest font-mono">Support & Échanges</span>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-2 tracking-tight">Une Question ? Écrivez-nous</h2>
        <p className="text-xs text-slate-500 mt-1 font-semibold">Notre équipe d'assistance aux candidats et directeurs RH répond sous 24h ouvrées.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Contact coordinates list */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl md:col-span-1 space-y-6">
          <h3 className="text-sm font-bold tracking-wider font-mono uppercase text-indigo-400">Coordonnées de l'agence</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3 text-xs">
              <MapPin size={18} className="text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Adresse administrative</p>
                <p className="text-slate-400 mt-0.5">15 Boulevard des Technologies, 44000 Nantes</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs">
              <Mail size={18} className="text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Support Clientèle</p>
                <p className="text-indigo-400 mt-0.5">contact@recruithub.io</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs">
              <Phone size={18} className="text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Téléphone direct RH</p>
                <p className="text-slate-400 mt-0.5">02 40 55 99 88</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact form - 2/3 wide */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 md:col-span-2">
          {showSuccess && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fade-in">
              <CheckCircle size={18} /> Merci ! Votre message de contact a bien été enregistré. Nous reviendrons vers vous très prochainement.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Mon Nom Complet</label>
                <input
                  type="text"
                  required
                  placeholder="Ex. Élise Martin"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Adresse Email</label>
                <input
                  type="email"
                  required
                  placeholder="Ex. elise@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Objet du Message</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 bg-white focus:border-indigo-500 focus:outline-hidden cursor-pointer"
              >
                <option value="Offres d'emploi">Offres d'emploi & Recrutement</option>
                <option value="Partenariat">Partenariat entreprise / Intégration</option>
                <option value="Assistance">Assistance technique candidat</option>
                <option value="Autre">Autre demande</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Description détaillée de votre question</label>
              <textarea
                required
                rows={4}
                placeholder="Spécifiez toutes les informations nécessaires pour guider notre réponse..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-slate-900 text-white font-bold py-2.5 px-6 rounded-xl text-xs shadow-md transition duration-150 cursor-pointer text-center"
            >
              Envoyer ma demande
            </button>
          </form>
        </div>
      </div>

    </div>
  );
};

/* ==========================================================================
   PAGE: CONNEXION (LOGIN)
   ========================================================================== */
interface LoginProps {
  setActiveTab: (tab: string) => void;
}

export const Login: React.FC<LoginProps> = ({ setActiveTab }) => {
  const { login, users } = useAppState();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'candidate' | 'recruiter'>('candidate');
  const [errorTxt, setErrorTxt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const success = login(email, role);
    if (success) {
      setErrorTxt('');
      setActiveTab(role === 'candidate' ? 'candidate_profile' : 'rh_dashboard');
    } else {
      setErrorTxt(`Email introuvable pour ce rôle. Saisissez d'abord un email valable ou enregistrez-vous dans l'onglet Inscription.`);
    }
  };

  const handleDemoFill = (demoRole: 'candidate' | 'recruiter') => {
    if (demoRole === 'candidate') {
      setEmail('sophian.alami@gmail.com');
      setRole('candidate');
    } else {
      setEmail('recruteur@optimatech.io');
      setRole('recruiter');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 font-sans text-left">
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-xl">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center justify-center gap-2">
            <LogIn className="text-indigo-600" size={20} /> Connexion Sécurisée
          </h2>
          <p className="text-xs text-slate-400 mt-1">Connectez-vous à votre espace personnel candidat ou RH.</p>
        </div>

        {errorTxt && (
          <div className="bg-rose-50 border border-rose-100 text-rose-800 text-xs p-3 rounded-lg mb-4 font-medium leading-relaxed">
            {errorTxt}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Choisissez votre rôle</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('candidate')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center cursor-pointer transition ${
                  role === 'candidate'
                    ? 'bg-indigo-600/10 text-indigo-700 border-indigo-400'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Candidat
              </button>
              <button
                type="button"
                onClick={() => setRole('recruiter')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center cursor-pointer transition ${
                  role === 'recruiter'
                    ? 'bg-indigo-600/10 text-indigo-700 border-indigo-400'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Recruteur
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Adresse Email</label>
            <input
              type="email"
              required
              placeholder="Saisissez votre email enregistré..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-slate-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-md transition duration-150 cursor-pointer"
          >
            S'authentifier
          </button>
        </form>

        {/* Demo Fast Access helper toolbar */}
        <div className="mt-8 pt-6 border-t border-slate-150 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-2">Comptes de test disponibles :</p>
          <div className="flex justify-center gap-2">
            <button
              onClick={() => handleDemoFill('candidate')}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold py-1.5 px-3 rounded-md transition"
            >
              Candidat Sophian
            </button>
            <button
              onClick={() => handleDemoFill('recruiter')}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold py-1.5 px-3 rounded-md transition"
            >
              Recruteur Marc
            </button>
          </div>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => setActiveTab('signup')}
            className="text-xs text-indigo-600 hover:underline hover:text-indigo-800"
          >
            Pas de compte ? Inscrivez-vous !
          </button>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   PAGE: INSCRIPTION (SIGNUP)
   ========================================================================== */
interface SignupProps {
  setActiveTab: (tab: string) => void;
}

export const Signup: React.FC<SignupProps> = ({ setActiveTab }) => {
  const { signup } = useAppState();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'candidate' | 'recruiter'>('candidate');
  const [companyName, setCompanyName] = useState('');
  const [errorTxt, setErrorTxt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const success = signup(name, email, role, role === 'recruiter' ? companyName : undefined);
    if (success) {
      setErrorTxt('');
      setActiveTab(role === 'candidate' ? 'candidate_profile' : 'rh_dashboard');
    } else {
      setErrorTxt('Cet email est déjà lié à un compte existant. Connectez-vous.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 font-sans text-left">
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-xl">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center justify-center gap-2">
            <UserPlus className="text-indigo-600" size={20} /> Création de Compte
          </h2>
          <p className="text-xs text-slate-400 mt-1">Rejoignez RecruitHub et diffusez vos compétences ou offres.</p>
        </div>

        {errorTxt && (
          <div className="bg-rose-50 border border-rose-100 text-rose-800 text-xs p-3 rounded-lg mb-4 font-medium leading-relaxed">
            {errorTxt}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Mon rôle principal</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('candidate')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center cursor-pointer transition ${
                  role === 'candidate'
                    ? 'bg-indigo-600/10 text-indigo-700 border-indigo-400'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Candidat
              </button>
              <button
                type="button"
                onClick={() => setRole('recruiter')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center cursor-pointer transition ${
                  role === 'recruiter'
                    ? 'bg-indigo-600/10 text-indigo-700 border-indigo-400'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Recruteur / RH
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Nom complet ou de contact</label>
            <input
              type="text"
              required
              placeholder="Ex. Éliane Robert"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Adresse Email</label>
            <input
              type="email"
              required
              placeholder="Ex. eliane.robert@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>

          {role === 'recruiter' && (
            <div className="animate-fade-in">
              <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Nom de l'entreprise associée</label>
              <input
                type="text"
                required
                placeholder="Ex. EcoSaaS SAS"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-slate-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-md transition duration-150 cursor-pointer"
          >
            Enregistrer mon espace
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => setActiveTab('login')}
            className="text-xs text-indigo-600 hover:underline hover:text-indigo-800"
          >
            Déjà inscrit ? Connectez-vous !
          </button>
        </div>
      </div>
    </div>
  );
};
