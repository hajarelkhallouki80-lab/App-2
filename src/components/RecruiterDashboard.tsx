/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAppState } from '../lib/state.tsx';
import { PipelineFunnelChart, MonthlyActivityChart } from './Charts.tsx';
import { Briefcase, FileCheck, Users, Percent, Bell, ArrowUpRight, TrendingUp, Calendar, Zap, ClipboardList } from 'lucide-react';

interface RecruiterDashboardProps {
  setActiveTab: (tab: string) => void;
}

export const RecruiterDashboard: React.FC<RecruiterDashboardProps> = ({ setActiveTab }) => {
  const { jobs, applications, candidates, activities } = useAppState();

  // Calculate live statistical indicators
  const totalJobs = jobs.length;
  const totalApps = applications.length;

  // Extract distinct candidate IDs
  const uniqueCandidateIds = Array.from(new Set(applications.map(app => app.candidateId)));
  const totalCandidates = uniqueCandidateIds.length || candidates.length;

  // Selection/Interview proportion calculation
  const interviewStatusCount = applications.filter(app => app.status === 'Interview').length;
  const interviewPercentage = totalApps > 0 ? Math.round((interviewStatusCount / totalApps) * 100) : 0;

  // Chart data calculations
  const chartData = [
    { label: 'Reçues (Nouveau)', value: applications.filter(a => a.status === 'Received').length, color: '#3b82f6' },
    { label: 'En Revue', value: applications.filter(a => a.status === 'InReview').length, color: '#f59e0b' },
    { label: 'Entretien', value: interviewStatusCount, color: '#8b5cf6' },
    { label: 'Acceptées (Recruté)', value: applications.filter(a => a.status === 'Accepted').length, color: '#10b981' },
    { label: 'Refusées', value: applications.filter(a => a.status === 'Refused').length, color: '#ef4444' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Upper Brand Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 font-sans tracking-tight">Tableau de Bord Recruteur / RH</h2>
          <p className="text-sm text-slate-500 mt-1">Gérez vos viviers de talents, analysez vos flux de recrutement et suivez les KPIs de l'entreprise.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('rh_jobs')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 px-4 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs transition"
          >
            <Briefcase size={14} /> Publier une offre
          </button>
          <button
            onClick={() => setActiveTab('rh_candidates')}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold py-2 px-4 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs transition"
          >
            <Users size={14} /> Gérer les candidatures
          </button>
        </div>
      </div>

      {/* Grid of Bento Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {/* Metric 1 */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs relative overflow-hidden group">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Offres Publiées</span>
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
              <Briefcase size={18} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 font-sans">{totalJobs}</span>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-full font-mono">En ligne</span>
          </div>
          <p className="text-xs text-slate-400 mt-2 font-medium">Offres de recrutement actives</p>
          <div className="absolute right-0 bottom-0 w-24 h-1 bg-indigo-600 transition-all duration-300 group-hover:w-full" />
        </div>

        {/* Metric 2 */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs relative overflow-hidden group">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Candidatures reçues</span>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
              <FileCheck size={18} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 font-sans">{totalApps}</span>
            <span className="text-xs bg-indigo-100 text-indigo-800 font-bold px-1.5 py-0.5 rounded-full font-mono">Dossiers</span>
          </div>
          <p className="text-xs text-slate-400 mt-2 font-medium">Accumulées toutes offres confondues</p>
          <div className="absolute right-0 bottom-0 w-24 h-1 bg-emerald-500 transition-all duration-300 group-hover:w-full" />
        </div>

        {/* Metric 3 */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs relative overflow-hidden group">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Talents Actifs</span>
            <div className="p-2.5 bg-purple-50 text-purple-600 rounded-lg">
              <Users size={18} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 font-sans">{totalCandidates}</span>
            <span className="text-xs bg-purple-100 text-purple-800 font-bold px-1.5 py-0.5 rounded-full font-mono">Uniques</span>
          </div>
          <p className="text-xs text-slate-400 mt-2 font-medium">Chercheurs d'emploi enregistrés</p>
          <div className="absolute right-0 bottom-0 w-24 h-1 bg-purple-600 transition-all duration-300 group-hover:w-full" />
        </div>

        {/* Metric 4 */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs relative overflow-hidden group">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Taux de Visite Clinique</span>
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-lg">
              <Percent size={18} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900 font-sans">{interviewPercentage}%</span>
            <span className="text-xs bg-rose-100 text-rose-800 font-bold px-1.5 py-0.5 rounded-full font-mono">Entretien</span>
          </div>
          <p className="text-xs text-slate-400 mt-2 font-medium">Taux de conversion des candidats</p>
          <div className="absolute right-0 bottom-0 w-24 h-1 bg-rose-500 transition-all duration-300 group-hover:w-full" />
        </div>
      </div>

      {/* Interactive Charts Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Chart A */}
        <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-xs">
          <PipelineFunnelChart data={chartData} />
        </div>

        {/* Chart B */}
        <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-xs">
          <MonthlyActivityChart />
        </div>
      </div>

      {/* Bottom Section: Recent Actions & Live Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Events logs - 2/3 wide */}
        <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-xs lg:col-span-2">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono mb-5 flex items-center gap-2">
            <TrendingUp size={16} className="text-indigo-600" /> Activités Récentes en Entreprise
          </h3>
          <div className="divide-y divide-slate-100">
            {activities.length === 0 ? (
              <p className="py-4 text-xs text-slate-400 italic text-center font-sans">Aucun événement enregistré récemment.</p>
            ) : (
              activities.slice(0, 5).map((act) => (
                <div key={act.id} className="py-3.5 flex items-start gap-3 transition hover:bg-slate-50 rounded-lg px-2 text-left">
                  <div className="mt-1 flex-shrink-0">
                    {act.type === 'apply' && (
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block ring-4 ring-blue-50" />
                    )}
                    {act.type === 'status_change' && (
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block ring-4 ring-amber-50" />
                    )}
                    {act.type === 'new_job' && (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block ring-4 ring-emerald-50" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-700 font-semibold">{act.message}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">{act.createdAt}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Task Assistant Drawer - 1/3 wide */}
        <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-xs">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono mb-5 flex items-center gap-2">
            <Zap size={16} className="text-indigo-600" /> Actions Immédiates RH
          </h3>
          <div className="space-y-3 font-sans">
            <button
              onClick={() => setActiveTab('rh_jobs')}
              className="w-full bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-900 transition p-3.5 text-left rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer"
            >
              <span>Publier une offre de recrutement</span>
              <ArrowUpRight size={14} />
            </button>
            <button
              onClick={() => setActiveTab('rh_candidates')}
              className="w-full bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-900 transition p-3.5 text-left rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer"
            >
              <span>Étudier les candidatures reçues</span>
              <ArrowUpRight size={14} />
            </button>
            <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-lg text-indigo-900 text-xs leading-relaxed">
              <p className="font-bold mb-1 flex items-center gap-1.5"><Calendar size={12} /> Conseil RH du jour :</p>
              Conservez des statuts clairs pour rassurer vos candidats. Plus de <strong>80% des postulants</strong> privilégient les entreprises transparentes dans leur suivi de recrutement.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
