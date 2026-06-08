/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { useAppState } from '../lib/state.tsx';
import { Search, MapPin, Briefcase, DollarSign, Send, CheckCircle, HelpCircle, X, Sparkles, SlidersHorizontal } from 'lucide-react';
import { Job } from '../types.ts';

interface JobListProps {
  setActiveTab: (tab: string) => void;
  selectedJobId: string | null;
  setSelectedJobId: (id: string | null) => void;
}

export const JobList: React.FC<JobListProps> = ({ setActiveTab, selectedJobId, setSelectedJobId }) => {
  const { jobs, currentUser, applyToJob, applications } = useAppState();

  // Filter States
  const [search, setSearch] = useState('');
  const [selectedSector, setSelectedSector] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedContract, setSelectedContract] = useState('All');

  // Apply Modal state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [letter, setLetter] = useState('');
  const [showApplySuccess, setShowApplySuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  // Extract sectors and locations for dynamic filters
  const uniqueSectors = useMemo(() => ['All', ...Array.from(new Set(jobs.map(j => j.sector)))], [jobs]);
  const uniqueLocations = useMemo(() => ['All', ...Array.from(new Set(jobs.map(j => j.location.split(' (')[0].trim())))], [jobs]);

  // Filter logic
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.companyName.toLowerCase().includes(search.toLowerCase()) ||
        job.description.toLowerCase().includes(search.toLowerCase());
      
      const matchSector = selectedSector === 'All' || job.sector === selectedSector;
      const matchLocation = selectedLocation === 'All' || job.location.includes(selectedLocation);
      const matchContract = selectedContract === 'All' || job.contractType === selectedContract;

      return matchSearch && matchSector && matchLocation && matchContract;
    });
  }, [jobs, search, selectedSector, selectedLocation, selectedContract]);

  // Handle default selection
  const activeJob = useMemo(() => {
    if (selectedJobId) {
      return jobs.find(j => j.id === selectedJobId) || jobs[0];
    }
    return filteredJobs[0] || null;
  }, [jobs, selectedJobId, filteredJobs]);

  const hasAlreadyApplied = useMemo(() => {
    if (!currentUser || !activeJob) return false;
    return applications.some(app => app.jobId === activeJob.id && app.candidateId === currentUser.id);
  }, [applications, activeJob, currentUser]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setErrorText('Veuillez vous connecter pour postuler à cette offre.');
      return;
    }
    if (currentUser.role !== 'candidate') {
      setErrorText('Seuls les comptes candidats peuvent postuler aux offres d\'emploi.');
      return;
    }

    if (activeJob) {
      const success = applyToJob(activeJob.id, letter);
      if (success) {
        setShowApplySuccess(true);
        setLetter('');
        setTimeout(() => {
          setShowApplySuccess(false);
          setIsApplyModalOpen(false);
        }, 2000);
      } else {
        setErrorText('Erreur lors du dépôt de dossier. Vous avez probablement déjà postulé.');
      }
    }
  };

  const handleApplyClick = () => {
    if (!currentUser) {
      setActiveTab('login');
      return;
    }
    setErrorText('');
    setIsApplyModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* Search Header Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="relative z-10 text-left">
          <span className="bg-indigo-500/20 text-indigo-300 text-xs font-bold font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-500/20">
            Trouvez votre prochain sommet
          </span>
          <h2 className="text-2xl md:text-3xl font-black mt-3 leading-none tracking-tight font-sans">
            Explorez les opportunités professionnelles
          </h2>
          <p className="text-slate-400 text-sm mt-2 font-medium">
            Postulez en un clic sur des offres uniques. Inspiré par les plus grandes plateformes.
          </p>
        </div>
        <div className="flex gap-2 relative z-10 w-full md:w-auto">
          {currentUser?.role === 'recruiter' && (
            <button
              onClick={() => setActiveTab('rh_jobs')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl shadow-lg cursor-pointer transition text-sm w-full md:w-auto"
            >
              Publier une offre RH
            </button>
          )}
        </div>
      </div>

      {/* Advanced Filters Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Keyword Field */}
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Rechercher par poste, mot-clé ou entreprise..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg p-2.5 pl-10 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>

          {/* Sector Field */}
          <div className="relative">
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg p-2.5 bg-white focus:border-indigo-500 focus:outline-hidden appearance-none cursor-pointer text-slate-700 font-semibold"
            >
              <option value="All">Tous les secteurs d'activité</option>
              {uniqueSectors.filter(s => s !== 'All').map(sec => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>

          {/* Location Field */}
          <div className="relative">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg p-2.5 bg-white focus:border-indigo-500 focus:outline-hidden appearance-none cursor-pointer text-slate-700 font-semibold"
            >
              <option value="All">Toutes les métropoles</option>
              {uniqueLocations.filter(l => l !== 'All').map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Contract Type Pills Filter */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mr-2 flex items-center gap-1">
            <SlidersHorizontal size={12} /> Type de contrat :
          </span>
          {['All', 'CDI', 'CDD', 'Stage', 'Freelance', 'Alternance'].map((contract) => (
            <button
              key={contract}
              onClick={() => setSelectedContract(contract)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                selectedContract === contract
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {contract === 'All' ? 'Tous' : contract}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Master List (2/5 size) */}
        <div className="lg:col-span-2 space-y-4 max-h-[800px] overflow-y-auto pr-1">
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono uppercase tracking-wider font-semibold">
            <span>Résultats de recherche</span>
            <span>{filteredJobs.length} offres adaptées</span>
          </div>

          {filteredJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => setSelectedJobId(job.id)}
              className={`p-5 rounded-xl border text-left cursor-pointer transition-all duration-250 ${
                activeJob?.id === job.id
                  ? 'bg-indigo-50/50 border-indigo-400 shadow-sm shadow-indigo-600/5'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-teal-50 text-indigo-700 text-lg border border-teal-100">
                  {job.companyLogo}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider font-mono bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full">
                  {job.contractType}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 mt-4 leading-tight">{job.title}</h3>
              <p className="text-xs font-semibold text-slate-500 mt-1">{job.companyName}</p>
              
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-slate-400 text-[11px] font-medium font-sans">
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {job.location.split(' (')[0]}
                </span>
                <span className="flex items-center gap-1 font-semibold text-slate-500 font-mono">
                  {job.salary}
                </span>
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <div className="p-8 text-center bg-slate-50 border border-slate-100 rounded-xl">
              <p className="text-sm text-slate-500 italic">Aucune offre d'emploi ne correspond à vos critères de recherche.</p>
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedSector('All');
                  setSelectedLocation('All');
                  setSelectedContract('All');
                }}
                className="mt-4 bg-slate-200 hover:bg-slate-350 text-slate-700 text-xs font-semibold py-1.5 px-3 rounded-lg transition"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>

        {/* Detail view sheet (3/5 size) */}
        <div className="lg:col-span-3">
          {activeJob ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 text-left shadow-xs sticky top-44">
              
              <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-100 pb-6 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-orange-50 text-indigo-700 text-2xl font-bold border border-orange-100 flex items-center justify-center">
                    {activeJob.companyLogo}
                  </div>
                  <div>
                    <h1 className="text-lg md:text-xl font-bold text-slate-900 font-sans tracking-tight">{activeJob.title}</h1>
                    <p className="text-sm font-semibold text-slate-500 mt-1 flex items-center gap-2">
                      {activeJob.companyName}
                      <span className="w-1.5 h-1.5 bg-slate-300 rounded-full inline-block" />
                      <span className="text-xs text-slate-400 font-mono">{activeJob.sector}</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {activeJob.contractType}
                  </span>
                </div>
              </div>

              {/* Badges items row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6 p-4 bg-slate-50 border border-slate-100 rounded-xl font-sans text-xs">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1">Localisation :</p>
                  <p className="font-semibold text-slate-700 flex items-center gap-1"><MapPin size={13} className="text-slate-400" /> {activeJob.location}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1">Rémunération projetée :</p>
                  <p className="font-semibold text-slate-700 flex items-center gap-1 font-mono"><DollarSign size={13} className="text-slate-400" /> {activeJob.salary}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1">Publié le :</p>
                  <p className="font-semibold text-slate-700 font-mono">{new Date(activeJob.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="space-y-6">
                
                {/* Description */}
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono mb-2">Description du Poste</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-sans">{activeJob.description}</p>
                </div>

                {/* Requirements bullets list */}
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono mb-3">Profil recherché & Prérequis</h3>
                  <ul className="space-y-2">
                    {activeJob.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 font-sans">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to Apply action bottom card */}
                <div className="pt-6 border-t border-slate-100 flex flex-wrap justify-between items-center gap-4">
                  <div>
                    {hasAlreadyApplied ? (
                      <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 text-emerald-800 py-2.5 px-5 rounded-xl text-xs font-bold">
                        <CheckCircle size={14} /> Déjà postulé ! En attente de révision RH.
                      </span>
                    ) : (
                      <button
                        onClick={handleApplyClick}
                        className="bg-indigo-600 hover:bg-slate-900 text-white font-semibold py-2.5 px-6 rounded-xl shadow-lg cursor-pointer transition text-sm flex items-center gap-2"
                      >
                        <Send size={14} /> Candidater en un clic
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => setActiveTab('about')}
                    className="text-indigo-600 hover:text-slate-900 text-xs font-semibold flex items-center gap-1 bg-indigo-50/50 py-1.5 px-3 rounded-lg hover:bg-indigo-100"
                  >
                    <Sparkles size={12} /> À propos de l'employeur
                  </button>
                </div>

              </div>

            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 border-dashed rounded-xl p-12 text-center h-[400px] flex flex-col justify-center items-center">
              <Briefcase className="text-slate-300 mb-3" size={36} />
              <p className="text-slate-500 italic text-sm">Sélectionnez une offre à gauche pour en afficher sa description complète.</p>
            </div>
          )}
        </div>

      </div>

      {/* Apply Form Dialog Overlay Modal */}
      {isApplyModalOpen && activeJob && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 relative shadow-2xl border border-slate-100 animate-slide-up text-left">
            
            <button
              onClick={() => setIsApplyModalOpen(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 transition"
              title="Fermer"
            >
              <X size={20} />
            </button>

            <h3 className="text-md font-bold text-slate-900 font-sans tracking-tight mb-2">
              Candidature en ligne
            </h3>
            <p className="text-xs text-slate-400 mb-5 pb-3 border-b border-slate-100">
              Postuler à l'offre : <span className="font-semibold text-slate-700">{activeJob.title}</span> chez {activeJob.companyName}
            </p>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              
              {/* Cover Letter */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Lettre d'accompagnement / Motivations</label>
                <textarea
                  required
                  rows={4}
                  value={letter}
                  onChange={(e) => setLetter(e.target.value)}
                  placeholder="Expliquez brièvement pourquoi ce poste s'aligne sur vos aspirations..."
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>

              {/* Fixed CV attachment indicator */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-500 flex items-center gap-1.5"><Briefcase size={14} /> CV joint à l'envoi :</span>
                <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-bold uppercase font-mono text-[10px]">
                  Simulé à l'envoi
                </span>
              </div>

              {errorText && (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 text-xs p-3 rounded-lg font-medium">
                  {errorText}
                </div>
              )}

              {showApplySuccess && (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs p-3 rounded-lg font-medium flex items-center gap-1.5">
                  <CheckCircle size={14} /> Candidature transmise avec succès !
                </div>
              )}

              <div className="pt-4 flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setIsApplyModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg transition shrink-0 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={showApplySuccess}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-5 rounded-lg transition shadow-lg shrink-0 cursor-pointer"
                >
                  DÉPOSER LE DOSSIER
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
