/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { useAppState } from '../lib/state.tsx';
import { ApplicationStatus, Application } from '../types.ts';
import { Search, MapPin, Mail, FileText, CheckCircle, ChevronDown, Award, Calendar, ExternalLink, Download, ArrowUpRight, X } from 'lucide-react';

export const RecruiterCandidates: React.FC = () => {
  const { applications, candidates, updateApplicationStatus } = useAppState();

  const [search, setSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | ApplicationStatus>('All');
  const [activeAppId, setActiveAppId] = useState<string | null>(null);

  // Dynamic values for filter dropdowns
  const jobsList = useMemo(() => ['All', ...Array.from(new Set(applications.map(app => app.jobTitle)))], [applications]);

  // General applications filtration
  const filteredApps = useMemo(() => {
    return applications.filter(app => {
      const matchSearch = app.candidateName.toLowerCase().includes(search.toLowerCase()) || 
                          app.candidateTitle.toLowerCase().includes(search.toLowerCase());
      
      const matchJob = selectedJob === 'All' || app.jobTitle === selectedJob;
      const matchStatus = selectedStatus === 'All' || app.status === selectedStatus;

      return matchSearch && matchJob && matchStatus;
    });
  }, [applications, search, selectedJob, selectedStatus]);

  // Active full detail candidate profile
  const selectedApp = useMemo(() => {
    if (activeAppId) {
      return applications.find(app => app.id === activeAppId) || null;
    }
    return filteredApps[0] || null;
  }, [applications, activeAppId, filteredApps]);

  const candidateProfile = useMemo(() => {
    if (!selectedApp) return null;
    return candidates.find(c => c.userId === selectedApp.candidateId) || null;
  }, [candidates, selectedApp]);

  // Simulation of CV design printing popup
  const [cvPrintApp, setCvPrintApp] = useState<Application | null>(null);

  const statusOptions: { value: ApplicationStatus; label: string; bg: string; text: string }[] = [
    { value: 'Received', label: 'Reçue (Nouveau)', bg: 'bg-blue-50 hover:bg-blue-100 border-blue-200', text: 'text-blue-700' },
    { value: 'InReview', label: 'En Cours d\'Analyse', bg: 'bg-amber-50 hover:bg-amber-100 border-amber-200', text: 'text-amber-700' },
    { value: 'Interview', label: 'Entretien Planifié', bg: 'bg-purple-50 hover:bg-purple-100 border-purple-200', text: 'text-purple-700' },
    { value: 'Accepted', label: 'Acceptée (Recruté)', bg: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200', text: 'text-emerald-700' },
    { value: 'Refused', label: 'Refusée (Non Retenu)', bg: 'bg-rose-50 hover:bg-rose-100 border-rose-200', text: 'text-rose-700' }
  ];

  const getStatusLabel = (st: ApplicationStatus) => {
    return statusOptions.find(opt => opt.value === st)?.label || st;
  };

  const getStatusColorClass = (st: ApplicationStatus) => {
    switch (st) {
      case 'Received': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'InReview': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Interview': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Accepted': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Refused': return 'bg-rose-100 text-rose-800 border-rose-250';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      <div className="mb-8 pb-4 border-b border-slate-200 text-left">
        <h2 className="text-2xl font-bold text-slate-900 font-sans tracking-tight">Gestion des Candidats & Suivi</h2>
        <p className="text-sm text-slate-500 mt-1">Gérez l'avancement des candidatures reçues, visualisez les CVs d'impact et planifiez vos entretiens d'embauche.</p>
      </div>

      {/* Database filters toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Keyword name searching */}
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Rechercher par nom de candidat..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-lg p-2.5 pl-9 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>

          {/* Job filtering */}
          <div className="relative">
            <select
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              className="w-full text-xs border border-slate-200 rounded-lg p-2.5 bg-white focus:border-indigo-500 focus:outline-hidden cursor-pointer"
            >
              <option value="All">Toutes les offres d'emploi</option>
              {jobsList.filter(j => j !== 'All').map(jobTitle => (
                <option key={jobTitle} value={jobTitle}>{jobTitle}</option>
              ))}
            </select>
          </div>

          {/* Status filtering */}
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as 'All' | ApplicationStatus)}
              className="w-full text-xs border border-slate-200 rounded-lg p-2.5 bg-white focus:border-indigo-500 focus:outline-hidden cursor-pointer"
            >
              <option value="All">Tous les statuts de candidature</option>
              {statusOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Master Detail Grid splits */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left column master list (2/5 size) */}
        <div className="lg:col-span-2 space-y-4 max-h-[700px] overflow-y-auto pr-1">
          <div className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider text-left">
            Dossiers de candidatures ({filteredApps.length})
          </div>

          {filteredApps.map((app) => (
            <div
              key={app.id}
              onClick={() => setActiveAppId(app.id)}
              className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-200 ${
                selectedApp?.id === app.id
                  ? 'bg-indigo-50/50 border-indigo-400 shadow-sm shadow-indigo-600/5'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xs">
                    {app.candidateName.charAt(0)}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 leading-none">{app.candidateName}</h3>
                    <p className="text-[10px] uppercase font-bold text-slate-400 font-mono mt-1 tracking-tight truncate max-w-[150px]">{app.candidateTitle}</p>
                  </div>
                </div>
                <span className={`text-[9px] font-bold font-mono uppercase px-2.5 py-1 rounded-full border ${getStatusColorClass(app.status)}`}>
                  {app.status}
                </span>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                <span className="font-semibold text-slate-600 truncate max-w-[140px]">{app.jobTitle}</span>
                <span className="font-mono">Postulé le {new Date(app.appliedAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}

          {filteredApps.length === 0 && (
            <div className="p-8 text-center bg-slate-50 border border-slate-200 border-dashed rounded-xl">
              <p className="text-xs text-slate-500 italic">Aucune candidature correspondante.</p>
            </div>
          )}
        </div>

        {/* Right column detail sheet candidate details cv (3/5 size) */}
        <div className="lg:col-span-3">
          {selectedApp ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 text-left shadow-xs sticky top-36">
              
              <div className="flex flex-wrap justify-between items-start gap-4 pb-6 border-b border-rose-50 mb-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-md shadow-inner ring-2 ring-slate-100">
                      {selectedApp.candidateName.charAt(0)}
                    </div>
                    <div>
                      <h1 className="text-md md:text-lg font-bold text-slate-900 font-sans tracking-tight">{selectedApp.candidateName}</h1>
                      <p className="text-xs text-slate-500 font-medium">{selectedApp.candidateEmail}</p>
                    </div>
                  </div>
                </div>

                {/* Status Trigger Dropdown */}
                <div className="relative">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1.5 text-right">Modifier le statut :</label>
                  <select
                    value={selectedApp.status}
                    onChange={(e) => updateApplicationStatus(selectedApp.id, e.target.value as ApplicationStatus)}
                    className="text-xs font-semibold border border-indigo-200 rounded-lg p-2 bg-indigo-50/50 text-indigo-800 focus:border-indigo-500 focus:outline-hidden cursor-pointer shadow-xs font-sans"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Main Candidate Bio info and details */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-2">Vise le poste :</h4>
                  <div className="p-3 bg-slate-50 border border-slate-150 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="text-xs font-bold text-slate-800">{selectedApp.jobTitle}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">Dossier de candidature N° {selectedApp.id.split('-')[1] || selectedApp.id}</p>
                    </div>
                    <span className="text-[10px] font-bold text-indigo-600 bg-white border border-slate-100 py-1 px-2.5 rounded-md font-mono">{selectedApp.cvName}</span>
                  </div>
                </div>

                {/* Candidate bio snippet if profile exists */}
                {candidateProfile ? (
                  <>
                    {candidateProfile.bio && (
                      <div>
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-2">Bio du Candidat :</h4>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">{candidateProfile.bio}</p>
                      </div>
                    )}

                    {candidateProfile.skills.length > 0 && (
                      <div>
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-2">Compétences Déclarées :</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {candidateProfile.skills.map((skill, index) => (
                            <span key={index} className="bg-slate-100 border border-slate-200 text-slate-700 font-semibold px-2.5 py-1 rounded text-[10px]">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Experiences Timeline */}
                    {candidateProfile.experiences.length > 0 && (
                      <div>
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-3">Parcours Professionnel :</h4>
                        <div className="space-y-3.5 border-l border-slate-200 pl-3">
                          {candidateProfile.experiences.map((exp, index) => (
                            <div key={index} className="relative text-xs">
                              <span className="absolute -left-[17px] top-1 w-2.5 h-2.5 bg-indigo-600 rounded-full border border-white" />
                              <p className="font-bold text-slate-800 leading-none">{exp.role}</p>
                              <p className="text-[10px] font-semibold text-slate-500 mt-1">{exp.company} — <span className="font-mono text-slate-400">{exp.duration}</span></p>
                              <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed bg-slate-50 p-2.5 border border-slate-100 rounded-lg">{exp.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-xs italic text-slate-400 py-2">Ce candidat n'a pas encore complété son CV profil interactif.</p>
                )}

                {/* Letter of attachment */}
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-2">Lettre d'accompagnement transmise :</h4>
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl font-serif text-xs text-slate-700 italic leading-relaxed">
                    "{selectedApp.coverLetter}"
                  </div>
                </div>

                {/* Print and view PDF buttons */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4 flex-wrap">
                  <button
                    onClick={() => setCvPrintApp(selectedApp)}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition shrink-0"
                  >
                    <Download size={12} /> Télécharger / Imprimer son CV (PDF)
                  </button>
                  <a
                    href={`mailto:${selectedApp.candidateEmail}`}
                    className="text-indigo-600 hover:text-indigo-900 text-xs font-semibold flex items-center gap-1.5 hover:underline"
                  >
                    Contacter par email <Mail size={13} />
                  </a>
                </div>

              </div>

            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 border-dashed rounded-xl p-12 text-center h-[350px] flex flex-col justify-center items-center">
              <FileText className="text-slate-300 mb-2 animate-pulse" size={32} />
              <p className="text-slate-500 italic text-sm">Veuillez sélectionner un dossier candidat à gauche pour étudier son profil de recrutement.</p>
            </div>
          )}
        </div>

      </div>

      {/* Styled Printable CV PDF Popup Modal Simulator */}
      {cvPrintApp && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-8 relative shadow-2xl overflow-y-auto max-h-[90vh] text-left animate-slide-up">
            
            <button
              onClick={() => setCvPrintApp(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-800 transition"
              title="Fermer la vue d'évaluation"
            >
              <X size={20} />
            </button>

            {/* Document Header */}
            <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-100 pb-3 mb-6 font-mono">
              <span>RÉSUMÉ DOCUMENTAIRE RH — PLATEFORME RECRUITHUB</span>
              <button
                onClick={() => window.print()}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-md font-bold transition flex items-center gap-1"
              >
                Imprimer <ArrowUpRight size={12} />
              </button>
            </div>

            {/* CV Design Canvas */}
            <div className="bg-white border-2 border-slate-100 rounded-xl p-6 md:p-8 shadow-inner font-sans">
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-2 border-indigo-600 pb-6 mb-6">
                <div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">{cvPrintApp.candidateName}</h1>
                  <p className="text-indigo-600 font-bold text-sm tracking-wide mt-1 uppercase">{cvPrintApp.candidateTitle}</p>
                </div>
                <div className="text-xs text-slate-500 space-y-1 font-mono">
                  <p>📧 Email : {cvPrintApp.candidateEmail}</p>
                  <p>🌍 Ville / Région : France (Majeure)</p>
                </div>
              </div>

              {candidateProfile ? (
                <div className="space-y-6 text-slate-800">
                  {candidateProfile.bio && (
                    <div>
                      <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-2 font-mono border-b border-indigo-50 pb-1">Profil & Résumé</h3>
                      <p className="text-xs text-slate-600 leading-relaxed italic">"{candidateProfile.bio}"</p>
                    </div>
                  )}

                  {/* Experiences */}
                  {candidateProfile.experiences.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-3 font-mono border-b border-indigo-50 pb-1">Expériences Professionnelles</h3>
                      <div className="space-y-4">
                        {candidateProfile.experiences.map((exp, idx) => (
                          <div key={idx} className="text-xs">
                            <div className="flex justify-between items-start font-semibold">
                              <span className="text-slate-900 text-sm">{exp.role} — <span className="text-indigo-600 font-medium">{exp.company}</span></span>
                              <span className="text-slate-400 font-mono italic text-[11px]">{exp.duration}</span>
                            </div>
                            <p className="text-slate-600 mt-1.5 leading-relaxed">{exp.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {candidateProfile.education.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-3 font-mono border-b border-indigo-50 pb-1">Parcours Universitaire</h3>
                      <div className="space-y-3">
                        {candidateProfile.education.map((edu, idx) => (
                          <div key={idx} className="text-xs flex justify-between items-baseline">
                            <span className="font-semibold text-slate-900">{edu.degree} — <span className="text-slate-500 font-medium">{edu.school}</span></span>
                            <span className="text-slate-400 font-mono font-bold">{edu.year}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills tags */}
                  {candidateProfile.skills.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-2 font-mono border-b border-indigo-50 pb-1">Compétences Clés</h3>
                      <div className="flex flex-wrap gap-1">
                        {candidateProfile.skills.map((skill, idx) => (
                          <span key={idx} className="bg-slate-100 border border-slate-200 text-slate-700 font-bold text-[10px] px-2.5 py-1 rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs italic text-slate-400">Ce candidat utilise un CV générique externe attaché.</p>
              )}

            </div>

            <div className="mt-6 flex justify-end gap-2 text-xs">
              <button
                onClick={() => setCvPrintApp(null)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-5 rounded-xl transition cursor-pointer"
              >
                Fermer l'évaluation
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
