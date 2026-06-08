/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../lib/state.tsx';
import { PlusCircle, Search, Edit2, Trash2, MapPin, Briefcase, FileText, Settings, X, Plus } from 'lucide-react';
import { Job } from '../types.ts';

export const RecruiterJobs: React.FC = () => {
  const { jobs, createJob, updateJob, deleteJob } = useAppState();

  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Form Fields State
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('Paris, France (Hybride)');
  const [contractType, setContractType] = useState<Job['contractType']>('CDI');
  const [sector, setSector] = useState('Technologie & Logiciels');
  const [salary, setSalary] = useState('45k - 55k € / an');
  const [description, setDescription] = useState('');
  const [requirementsInput, setRequirementsInput] = useState('');

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.sector.toLowerCase().includes(search.toLowerCase())
  );

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    // Split requirements by commas or new lines
    const requirements = requirementsInput
      .split('\n')
      .map(r => r.trim())
      .filter(r => r.length > 0);

    createJob({
      title,
      location,
      contractType,
      sector,
      salary,
      description,
      requirements: requirements.length > 0 ? requirements : ['Passion et motivation']
    });

    // Reset States
    setTitle('');
    setLocation('Paris, France (Hybride)');
    setContractType('CDI');
    setSector('Technologie & Logiciels');
    setSalary('45k - 55k € / an');
    setDescription('');
    setRequirementsInput('');
    setIsFormOpen(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-4 border-b border-slate-200">
        <div className="text-left">
          <h2 className="text-2xl font-bold text-slate-900 font-sans tracking-tight">Gestion des Offres d'Emploi</h2>
          <p className="text-sm text-slate-500 mt-1">Publiez ou modifiez vos postes à pourvoir pour attirer le meilleur vivier de candidats.</p>
        </div>
        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="bg-indigo-600 hover:bg-slate-900 text-white py-2.5 px-5 rounded-xl text-sm font-semibold shadow-md flex items-center gap-2 cursor-pointer transition duration-150"
        >
          {isFormOpen ? <X size={16} /> : <Plus size={16} />}
          {isFormOpen ? "Annuler le formulaire" : "Publier une nouvelle offre"}
        </button>
      </div>

      {/* Form Container */}
      {isFormOpen && (
        <div className="bg-white border border-slate-200 shadow-xl rounded-xl p-6 md:p-8 mb-8 text-left animate-slide-down">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-6">
            <h3 className="text-base font-bold text-slate-800">Détail du Poste Recrutement</h3>
            <button onClick={() => setIsFormOpen(false)} className="text-slate-400 hover:text-slate-700">
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handlePostSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Intitulé de poste officiel</label>
                <input
                  type="text"
                  required
                  placeholder="Ex. Développeur Senior Cloud Rust"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Secteur / Domaine d'Activité</label>
                <input
                  type="text"
                  required
                  placeholder="Ex. Technologie, Marketing, Énergie..."
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Localisation & Modalités</label>
                <input
                  type="text"
                  required
                  placeholder="Ex. Nantes (Télétravail autorisé)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Salaire / Modèle Rémunération</label>
                <input
                  type="text"
                  required
                  placeholder="Ex. 42k - 48k € / an"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Type de contrat de travail</label>
                <select
                  value={contractType}
                  onChange={(e) => setContractType(e.target.value as Job['contractType'])}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 bg-white focus:border-indigo-500 focus:outline-hidden cursor-pointer"
                >
                  <option value="CDI">CDI (Contrat à Durée Indéterminée)</option>
                  <option value="CDD">CDD (Contrat à Durée Déterminée)</option>
                  <option value="Stage">Stage</option>
                  <option value="Freelance">Freelance / Indépendant</option>
                  <option value="Alternance">Alternance</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Description de la mission</label>
              <textarea
                required
                rows={4}
                placeholder="Rédigez un court paragraphe explicatif de la mission et du projet d'entreprise..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase font-mono mb-1.5">Prérequis académiques, techniques & humains (un par ligne)</label>
              <textarea
                rows={3}
                placeholder="Ex : Maîtrise de Rust et PostgreSQL&#10;Esprit d'équipe&#10;Anglais technique"
                value={requirementsInput}
                onChange={(e) => setRequirementsInput(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold py-2 px-4 rounded-lg transition cursor-pointer"
              >
                Fermer
              </button>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 px-5 rounded-lg transition shadow-md cursor-pointer animate-pulse"
              >
                DIFFUSER L'OFFRE RH
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Grid List View */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Filtrer mes offres publiées..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs border border-slate-200 rounded-lg p-2 pl-9 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
        <div className="text-xs text-slate-400 font-mono font-medium">
          {filteredJobs.length} offres affichées
        </div>
      </div>

      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <div key={job.id} className="bg-slate-50 border border-slate-150 rounded-xl p-5 text-left flex justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg bg-white border border-slate-100 rounded-lg p-1 w-8 h-8 flex items-center justify-center shadow-xs">{job.companyLogo}</span>
                <h3 className="text-sm font-bold text-slate-800">{job.title}</h3>
                <span className="bg-indigo-50 text-indigo-700 border border-indigo-150 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                  {job.contractType}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[11px] text-slate-500 font-medium mt-4 font-sans">
                <p className="flex items-center gap-1"><MapPin size={12} /> {job.location}</p>
                <p className="flex items-center gap-1 font-mono">{job.salary}</p>
                <p className="flex items-center gap-1 text-slate-400">📅 Publiée le : {new Date(job.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => deleteJob(job.id)}
                className="p-2 text-rose-500 hover:text-white rounded-lg hover:bg-rose-500 cursor-pointer transition border border-rose-100 hover:border-transparent bg-white shadow-xs"
                title="Supprimer cette offre d'emploi"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}

        {filteredJobs.length === 0 && (
          <div className="text-center p-12 bg-slate-50 border border-slate-200 border-dashed rounded-xl">
            <Briefcase className="text-slate-300 mx-auto mb-2" size={32} />
            <p className="text-xs text-slate-400">Aucune offre d'emploi saisie ou n'est compatible avec la recherche.</p>
          </div>
        )}
      </div>

    </div>
  );
};
