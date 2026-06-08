/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../lib/state.tsx';
import { User, Briefcase, GraduationCap, Plus, Trash2, Save, FileText, Upload, PlusCircle, CheckCircle, MapPin } from 'lucide-react';

export const CandidateProfile: React.FC = () => {
  const { currentUser, candidates, updateCandidateProfile } = useAppState();

  const profile = candidates.find(c => c.userId === currentUser?.id) || {
    userId: currentUser?.id || '',
    title: '',
    bio: '',
    skills: [],
    location: '',
    experiences: [],
    education: [],
    cvName: null,
    cvDataUrl: null
  };

  // Local states
  const [name, setName] = useState(currentUser?.name || '');
  const [title, setTitle] = useState(profile.title || '');
  const [location, setLocation] = useState(profile.location || '');
  const [bio, setBio] = useState(profile.bio || '');
  
  const [skills, setSkills] = useState<string[]>(profile.skills || []);
  const [newSkill, setNewSkill] = useState('');

  const [experiences, setExperiences] = useState(profile.experiences || []);
  const [newExp, setNewExp] = useState({ company: '', role: '', duration: '', description: '' });

  const [education, setEducation] = useState(profile.education || []);
  const [newEdu = { school: '', degree: '', year: '' }, setNewEdu] = useState({ school: '', degree: '', year: '' });

  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedCvName, setUploadedCvName] = useState<string | null>(profile.cvName);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  // File drag & drop setup
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const processFile = (file: File) => {
    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
      setUploadedCvName(file.name);
      // Simulate file load
      updateCandidateProfile({
        cvName: file.name,
        cvDataUrl: 'simulated_uploaded_' + file.name
      });
      triggerSaveToast();
    } else {
      alert('Veuillez sélectionner un fichier au format PDF uniquement.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerSaveToast = () => {
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCandidateProfile({
      name,
      title,
      location,
      bio,
      skills,
      experiences,
      education,
      cvName: uploadedCvName
    });
    triggerSaveToast();
  };

  // Add Skill
  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      e.preventDefault();
      if (!skills.includes(newSkill.trim())) {
        setSkills([...skills, newSkill.trim()]);
      }
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  // Work experiences manipulation
  const handleAddExperience = (e: React.MouseEvent) => {
    e.preventDefault();
    if (newExp.company && newExp.role && newExp.duration) {
      setExperiences([...experiences, newExp]);
      setNewExp({ company: '', role: '', duration: '', description: '' });
    }
  };

  const handleRemoveExperience = (index: number) => {
    setExperiences(experiences.filter((_, idx) => idx !== index));
  };

  // Education milestones manipulation
  const handleAddEducation = (e: React.MouseEvent) => {
    e.preventDefault();
    if (newEdu.school && newEdu.degree && newEdu.year) {
      setEducation([...education, newEdu]);
      setNewEdu({ school: '', degree: '', year: '' });
    }
  };

  const handleRemoveEducation = (index: number) => {
    setEducation(education.filter((_, idx) => idx !== index));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Toast Alert */}
      {showSaveSuccess && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-600 text-white font-semibold rounded-lg shadow-xl py-3 px-5 flex items-center gap-2.5 animate-slide-in">
          <CheckCircle size={18} /> Profil sauvegardé avec succès !
        </div>
      )}

      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 font-sans tracking-tight">Mon Profil Candidat</h2>
          <p className="text-sm text-slate-500 mt-1">Gérez vos informations de recrutement visibles par les entreprises.</p>
        </div>
        <button
          onClick={handleSubmit}
          className="bg-indigo-600 hover:bg-slate-900 text-white py-2.5 px-6 rounded-lg text-sm font-semibold shadow-md flex items-center gap-2 cursor-pointer transition duration-150"
        >
          <Save size={16} /> Enregistrer
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Informations Générales */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <h3 className="text-md font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <User className="text-indigo-600" size={18} /> Informations Générales
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase font-mono mb-1.5">Nom Complet</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                placeholder="Ex. Sophian Alami"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase font-mono mb-1.5">Titre du Profil (Poste Requis)</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                placeholder="Ex. Développeur Frontend React"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase font-mono mb-1.5">Localisation & Télétravail</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-slate-400" size={16} />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg p-2.5 pl-10 focus:border-indigo-500 focus:outline-hidden"
                  placeholder="Ex. Paris (Hybride) ou Télétravail complet"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase font-mono mb-1.5">Mini-Bio / Résumé Professionnel</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden resize-none"
                placeholder="Décrivez brièvement vos motivations, votre expertise et ce que vous cherchez..."
              />
            </div>
          </div>
        </div>

        {/* Section 2: CV PDF */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <h3 className="text-md font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <FileText className="text-indigo-600" size={18} /> Curriculum Vitae (CV)
          </h3>
          
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition flex flex-col items-center justify-center ${
              isDragOver ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:border-indigo-300'
            }`}
          >
            <Upload className="text-slate-400 mb-3" size={32} />
            <p className="text-sm font-semibold text-slate-700">Glissez-déposez votre CV ici (Format PDF requis)</p>
            <p className="text-xs text-slate-500 mt-1">ou cliquez ci-dessous pour choisir un fichier.</p>
            <input
              type="file"
              id="cv-file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <label
              htmlFor="cv-file"
              className="mt-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold py-2 px-4 rounded-lg shadow-xs cursor-pointer transition"
            >
              Parcourir les fichiers
            </label>
          </div>

          {uploadedCvName && (
            <div className="mt-4 p-3 bg-indigo-50/50 border border-indigo-100 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-indigo-600 text-white rounded-lg">
                  <FileText size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-indigo-900 truncate max-w-sm">{uploadedCvName}</p>
                  <p className="text-[10px] text-indigo-500 font-medium">Document d'application validé</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setUploadedCvName(null)}
                className="text-slate-400 hover:text-rose-600 transition"
                title="Supprimer le document"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Section 3: Expériences professionnelles */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <h3 className="text-md font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <Briefcase className="text-indigo-600" size={18} /> Expériences Professionnelles
          </h3>

          {/* List existing */}
          {experiences.length > 0 ? (
            <div className="space-y-4 mb-6">
              {experiences.map((exp, index) => (
                <div key={index} className="p-4 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{exp.role}</h4>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{exp.company} — <span className="font-mono text-slate-400">{exp.duration}</span></p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{exp.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveExperience(index)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded-sm hover:bg-white transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 mb-6 italic text-center py-2">Saisissez votre première expérience professionnelle ci-dessous.</p>
          )}

          {/* Add form */}
          <div className="bg-slate-50 p-4 border border-slate-150 rounded-lg space-y-3">
            <p className="text-xs font-bold text-slate-600">Ajouter une expérience</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Rôle (ex: Product Manager)"
                value={newExp.role}
                onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                className="text-xs border border-slate-200 bg-white rounded-lg p-2 focus:border-indigo-500 focus:outline-hidden"
              />
              <input
                type="text"
                placeholder="Entreprise (ex: Google France)"
                value={newExp.company}
                onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                className="text-xs border border-slate-200 bg-white rounded-lg p-2 focus:border-indigo-500 focus:outline-hidden"
              />
              <input
                type="text"
                placeholder="Durée (ex: 2 ans, 2024 - Présent)"
                value={newExp.duration}
                onChange={(e) => setNewExp({ ...newExp, duration: e.target.value })}
                className="text-xs border border-slate-200 bg-white rounded-lg p-2 focus:border-indigo-500 focus:outline-hidden"
              />
            </div>
            <textarea
              placeholder="Description des missions clés effectuée..."
              value={newExp.description}
              onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
              rows={2}
              className="w-full text-xs border border-slate-200 bg-white rounded-lg p-2 focus:border-indigo-500 focus:outline-hidden resize-none"
            />
            <button
              onClick={handleAddExperience}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer transition"
            >
              <PlusCircle size={14} /> Ajouter l'expérience
            </button>
          </div>
        </div>

        {/* Section 4: Formations */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <h3 className="text-md font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <GraduationCap className="text-indigo-600" size={18} /> Formations, Diplômes & Écoles
          </h3>

          {/* List existing */}
          {education.length > 0 ? (
            <div className="space-y-4 mb-6">
              {education.map((edu, index) => (
                <div key={index} className="p-4 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{edu.degree}</h4>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{edu.school} — <span className="font-mono text-slate-400">{edu.year}</span></p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveEducation(index)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded-sm hover:bg-white transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 mb-6 italic text-center py-2">Saisissez votre première formation académique ci-dessous.</p>
          )}

          {/* Add form */}
          <div className="bg-slate-50 p-4 border border-slate-150 rounded-lg space-y-3">
            <p className="text-xs font-bold text-slate-600">Ajouter une formation</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Diplôme / Titre (ex: Bac + 5 Ingénieur)"
                value={newEdu.degree}
                onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
                className="text-xs border border-slate-200 bg-white rounded-lg p-2 focus:border-indigo-500 focus:outline-hidden"
              />
              <input
                type="text"
                placeholder="École / Université (ex: Sorbonne)"
                value={newEdu.school}
                onChange={(e) => setNewEdu({ ...newEdu, school: e.target.value })}
                className="text-xs border border-slate-200 bg-white rounded-lg p-2 focus:border-indigo-500 focus:outline-hidden"
              />
              <input
                type="text"
                placeholder="Année d'obtention (ex: 2024)"
                value={newEdu.year}
                onChange={(e) => setNewEdu({ ...newEdu, year: e.target.value })}
                className="text-xs border border-slate-200 bg-white rounded-lg p-2 focus:border-indigo-500 focus:outline-hidden"
              />
            </div>
            <button
              onClick={handleAddEducation}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer transition"
            >
              <PlusCircle size={14} /> Ajouter la formation
            </button>
          </div>
        </div>

        {/* Section 5: Compétences Clés */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <h3 className="text-md font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <Plus className="text-indigo-600" size={18} /> Compétences d'Expertise
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase font-mono mb-2">Ajouter des mots-clés de compétences (Appuyez sur Entrée)</label>
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={handleAddSkill}
                className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-hidden"
                placeholder="Ex. Tailwind CSS, Docker, Management, Négociation..."
              />
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 bg-indigo-50 border border-indigo-150 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold select-none shadow-xs"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-indigo-400 hover:text-indigo-800 font-bold ml-1 text-[11px] focus:outline-hidden cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
              {skills.length === 0 && (
                <span className="text-xs text-slate-400 italic">Aucune compétence enregistrée pour le moment.</span>
              )}
            </div>
          </div>
        </div>

        {/* Lower Save Actions button */}
        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-slate-900 text-white text-md font-semibold py-3 px-8 rounded-xl shadow-lg cursor-pointer transition duration-150"
          >
            Enregistrer les modifications
          </button>
        </div>

      </form>
    </div>
  );
};
