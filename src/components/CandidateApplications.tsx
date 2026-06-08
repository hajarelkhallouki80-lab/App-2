/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../lib/state.tsx';
import { Briefcase, Calendar, CheckSquare, Clock, CheckCircle2, ChevronRight, XCircle, Search } from 'lucide-react';
import { ApplicationStatus } from '../types.ts';

export const CandidateApplications: React.FC = () => {
  const { currentUser, applications } = useAppState();
  const [activeFilter, setActiveFilter] = useState<'All' | ApplicationStatus>('All');

  const myApps = applications.filter(app => app.candidateId === currentUser?.id);

  const filteredApps = myApps.filter(app => {
    return activeFilter === 'All' || app.status === activeFilter;
  });

  // Visual helper for status mapping
  const statusProperties: Record<ApplicationStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
    'Received': {
      label: 'Candidature Reçue',
      color: 'text-blue-700',
      bg: 'bg-blue-50 border-blue-200',
      icon: <Clock size={14} className="text-blue-700" />
    },
    'InReview': {
      label: 'En Cours d\'Analyse',
      color: 'text-amber-700',
      bg: 'bg-amber-50 border-amber-200',
      icon: <Clock size={14} className="text-amber-700" />
    },
    'Interview': {
      label: 'Entretien Planifié',
      color: 'text-purple-700',
      bg: 'bg-purple-50 border-purple-200',
      icon: <Calendar size={14} className="text-purple-700" />
    },
    'Accepted': {
      label: 'Offre d\'Embauche Proposée',
      color: 'text-emerald-700',
      bg: 'bg-emerald-50 border-emerald-200',
      icon: <CheckCircle2 size={14} className="text-emerald-700" />
    },
    'Refused': {
      label: 'Non Retenu',
      color: 'text-rose-700',
      bg: 'bg-rose-50 border-rose-200',
      icon: <XCircle size={14} className="text-rose-700" />
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      <div className="mb-8 pb-4 border-b border-slate-200 text-left">
        <h2 className="text-2xl font-bold text-slate-900 font-sans tracking-tight">Mes Candidatures En Cours</h2>
        <p className="text-sm text-slate-500 mt-1">Consultez et suivez en temps réel l'évolution de vos dossiers déposés auprès des recruteurs.</p>
      </div>

      {/* Filter toolbar */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mr-2">Filtrer par statut :</span>
        {(['All', 'Received', 'InReview', 'Interview', 'Accepted', 'Refused'] as const).map(f => {
          const count = f === 'All' ? myApps.length : myApps.filter(a => a.status === f).length;
          const label = f === 'All' ? 'Toutes' : statusProperties[f]?.label.split(' ')[0] || f;
          return (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition flex items-center gap-1.5 ${
                activeFilter === f
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {label} ({count})
            </button>
          );
        })}
      </div>

      {/* Applications lists */}
      <div className="space-y-5">
        {filteredApps.map((app) => {
          const props = statusProperties[app.status] || statusProperties['Received'];
          return (
            <div key={app.id} className="bg-white border border-slate-200 rounded-xl p-6 text-left shadow-xs transition-transform duration-200 hover:scale-[1.005]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg">
                    {app.companyName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{app.jobTitle}</h3>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{app.companyName}</p>
                    <div className="flex items-center gap-4 text-slate-400 text-[10px] font-semibold mt-3 font-mono">
                      <span className="flex items-center gap-1"><Calendar size={12} /> Postulé le : {new Date(app.appliedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${props.bg}`}>
                    {props.icon}
                    {props.label}
                  </span>
                </div>

              </div>

              {/* Progress timeline representation visually showing candidate steps */}
              <div className="mt-6 pt-5 border-t border-slate-150">
                <p className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-4">Progression du processus de recrutement :</p>
                
                <div className="relative flex justify-between items-center w-full max-w-lg">
                  {/* Progress Line Bar background */}
                  <div className="absolute top-3.5 left-0 right-0 h-1 bg-slate-100 rounded-lg -z-10" />
                  
                  {/* Actual progress highlight */}
                  <div
                    className="absolute top-3.5 left-0 h-1 bg-indigo-600 rounded-lg -z-10 transition-all duration-500"
                    style={{
                      width: 
                        app.status === 'Received' ? '0%' :
                        app.status === 'InReview' ? '33.33%' :
                        app.status === 'Interview' ? '66.66%' :
                        app.status === 'Accepted' || app.status === 'Refused' ? '100%' : '0%'
                    }}
                  />

                  {/* Node 1: Received */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs shadow-inner ${
                      app.status === 'Received' || app.status === 'InReview' || app.status === 'Interview' || app.status === 'Accepted'
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                    }`}>
                      1
                    </div>
                    <span className="text-[9px] font-bold font-mono uppercase text-slate-500 mt-2">Dossier Reçu</span>
                  </div>

                  {/* Node 2: InReview */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs shadow-inner ${
                      app.status === 'InReview' || app.status === 'Interview' || app.status === 'Accepted'
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                    }`}>
                      2
                    </div>
                    <span className="text-[9px] font-bold font-mono uppercase text-slate-500 mt-2">En Revue</span>
                  </div>

                  {/* Node 3: Interview */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs shadow-inner ${
                      app.status === 'Interview' || app.status === 'Accepted'
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                    }`}>
                      3
                    </div>
                    <span className="text-[9px] font-bold font-mono uppercase text-slate-500 mt-2">Entretien</span>
                  </div>

                  {/* Node 4: Decision */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs shadow-inner ${
                      app.status === 'Accepted'
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : app.status === 'Refused'
                        ? 'bg-rose-600 text-white border-rose-500'
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                    }`}>
                      4
                    </div>
                    <span className="text-[9px] font-bold font-mono uppercase text-slate-500 mt-2">Décision</span>
                  </div>

                </div>
              </div>

              {/* Cover Letter expander */}
              <div className="mt-5 pt-4 bg-slate-50 rounded-lg p-3.5 border border-slate-100 text-xs">
                <p className="font-bold text-slate-500 uppercase font-mono tracking-wider text-[9px] mb-1.5">Ma lettre d'accompagnement transmise :</p>
                <p className="text-slate-600 leading-relaxed italic">{app.coverLetter}</p>
                <p className="text-[10px] text-indigo-600 mt-2.5 font-bold">📄 CV attaché : {app.cvName}</p>
              </div>

            </div>
          );
        })}

        {myApps.length === 0 && (
          <div className="text-center p-12 bg-slate-50 border border-slate-200 border-dashed rounded-xl">
            <Briefcase className="text-slate-300 mx-auto mb-3" size={40} />
            <h3 className="text-sm font-bold text-slate-800">Aucun dossier déposé</h3>
            <p className="text-xs text-slate-400 mt-1 mb-4">Vous n'avez pas encore postulé à une offre d'emploi.</p>
            <button
              onClick={() => document.getElementById('jobs')?.click()}
              className="bg-indigo-600 hover:bg-slate-950 text-white text-xs font-semibold py-2 px-4 rounded-lg transition shadow-md"
            >
              Parcourir les offres d'emploi
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
