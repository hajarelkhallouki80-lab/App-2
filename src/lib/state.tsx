/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Company, Job, Candidate, Application, Notification, Activity, ApplicationStatus } from '../types.ts';
import {
  INITIAL_COMPANIES,
  INITIAL_USERS,
  INITIAL_CANDIDATES,
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACTIVITIES
} from '../data/mockData.ts';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  companies: Company[];
  jobs: Job[];
  candidates: Candidate[];
  applications: Application[];
  notifications: Notification[];
  activities: Activity[];
  
  // Auth actions
  login: (email: string, role: 'candidate' | 'recruiter') => boolean;
  signup: (name: string, email: string, role: 'candidate' | 'recruiter', companyName?: string) => boolean;
  logout: () => void;
  
  // Candidate actions
  updateCandidateProfile: (candidateData: Partial<Candidate> & { name?: string }) => void;
  applyToJob: (jobId: string, coverLetter: string, cvName?: string) => boolean;
  
  // Recruiter actions
  createJob: (jobData: Omit<Job, 'id' | 'companyId' | 'companyName' | 'companyLogo' | 'createdAt' | 'isActive'>) => void;
  updateJob: (jobId: string, jobData: Partial<Job>) => void;
  deleteJob: (jobId: string) => void;
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
  
  // Notifications actions
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from local storage or mock files
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('rh_curr_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('rh_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [companies, setCompanies] = useState<Company[]>(() => {
    const saved = localStorage.getItem('rh_companies');
    return saved ? JSON.parse(saved) : INITIAL_COMPANIES;
  });

  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('rh_jobs');
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });

  const [candidates, setCandidates] = useState<Candidate[]>(() => {
    const saved = localStorage.getItem('rh_candidates');
    return saved ? JSON.parse(saved) : INITIAL_CANDIDATES;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('rh_applications');
    return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('rh_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('rh_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  // Sync back to local storage
  useEffect(() => {
    localStorage.setItem('rh_curr_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('rh_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('rh_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('rh_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('rh_candidates', JSON.stringify(candidates));
  }, [candidates]);

  useEffect(() => {
    localStorage.setItem('rh_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('rh_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('rh_activities', JSON.stringify(activities));
  }, [activities]);

  // Implement actions
  const login = (email: string, role: 'candidate' | 'recruiter'): boolean => {
    // Find existing user in simulated database
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
    if (foundUser) {
      setCurrentUser(foundUser);
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, role: 'candidate' | 'recruiter', companyName?: string): boolean => {
    // Check if user already exists
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return false;
    }

    const newUserId = `user-${Date.now()}`;
    const newUser: User = {
      id: newUserId,
      email: email,
      name: name,
      role: role,
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [...prev, newUser]);
    
    if (role === 'candidate') {
      const newCandidate: Candidate = {
        userId: newUserId,
        title: 'Chercheur d\'emploi motivé',
        bio: 'Nouveau profil candidat créé sur la plateforme.',
        skills: [],
        location: 'France',
        experiences: [],
        education: [],
        cvName: null,
        cvDataUrl: null
      };
      setCandidates(prev => [...prev, newCandidate]);
    } else {
      // Recruiter sign up, optionally create a new company representation
      const compId = `co-${Date.now()}`;
      const nameOfCompany = companyName || 'Nouvelle Entreprise SAS';
      const newCompany: Company = {
        id: compId,
        name: nameOfCompany,
        logo: nameOfCompany.charAt(0).toUpperCase(),
        sector: 'Services Professionnels / Conseil',
        location: 'Paris, France',
        description: `Profil entreprise de ${nameOfCompany}, nouvellement inscrit.`,
        website: 'https://monentreprise.com'
      };
      setCompanies(prev => [...prev, newCompany]);
    }

    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateCandidateProfile = (candidateData: Partial<Candidate> & { name?: string }) => {
    if (!currentUser || currentUser.role !== 'candidate') return;

    // Update User Name if changed
    if (candidateData.name && candidateData.name !== currentUser.name) {
      setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, name: candidateData.name! } : u));
      setCurrentUser(prev => prev ? { ...prev, name: candidateData.name! } : null);
    }

    // Update Candidate sub-table
    setCandidates(prev => {
      const exists = prev.some(c => c.userId === currentUser.id);
      if (exists) {
        return prev.map(c => c.userId === currentUser.id ? { ...c, ...candidateData } : c);
      } else {
        return [...prev, {
          userId: currentUser.id,
          title: candidateData.title || '',
          bio: candidateData.bio || '',
          skills: candidateData.skills || [],
          location: candidateData.location || '',
          experiences: candidateData.experiences || [],
          education: candidateData.education || [],
          cvName: candidateData.cvName || null,
          cvDataUrl: candidateData.cvDataUrl || null
        }];
      }
    });

    // Update applications representation of Candidate metadata
    setApplications(prev => prev.map(app => {
      if (app.candidateId === currentUser.id) {
        return {
          ...app,
          candidateName: candidateData.name || app.candidateName,
          candidateTitle: candidateData.title || app.candidateTitle,
          cvName: candidateData.cvName || app.cvName
        };
      }
      return app;
    }));
  };

  const applyToJob = (jobId: string, coverLetter: string, cvName?: string): boolean => {
    if (!currentUser || currentUser.role !== 'candidate') return false;

    // Check if already applied
    if (applications.some(app => app.jobId === jobId && app.candidateId === currentUser.id)) {
      return false;
    }

    const job = jobs.find(j => j.id === jobId);
    if (!job) return false;

    const candidateProfile = candidates.find(c => c.userId === currentUser.id);
    const cvToUse = cvName || candidateProfile?.cvName || 'Mon_CV_Generique.pdf';

    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.companyName,
      candidateId: currentUser.id,
      candidateName: currentUser.name,
      candidateEmail: currentUser.email,
      candidateTitle: candidateProfile?.title || 'Candidat qualifié',
      coverLetter: coverLetter,
      status: 'Received',
      appliedAt: new Date().toISOString(),
      cvName: cvToUse
    };

    setApplications(prev => [newApp, ...prev]);

    // Create Notification and Activity
    const activityText = `${currentUser.name} a postulé à l'offre "${job.title}" de ${job.companyName}`;
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      type: 'apply',
      message: activityText,
      createdAt: 'À l\'instant'
    };
    setActivities(prev => [newActivity, ...prev]);

    // Notification for recruiter (simple broadcast to all users right now, simulating active recruiter view)
    const newNotifRec: Notification = {
      id: `notif-${Date.now()}`,
      userId: 'user-rec-1', // Simulated primary recruiter Marc Durand
      title: 'Nouvelle candidature !',
      message: `${currentUser.name} a candidaté pour "${job.title}". Consultez son profil et sa lettre d'accompagnement.`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotifRec, ...prev]);

    return true;
  };

  const createJob = (jobData: Omit<Job, 'id' | 'companyId' | 'companyName' | 'companyLogo' | 'createdAt' | 'isActive'>) => {
    if (!currentUser || currentUser.role !== 'recruiter') return;

    // Distribute under default Recruiter company (mock Marc Durand's company is Optima Tech, co-1)
    // Or discover if recruiter has a custom company
    const associatedCompany = companies[0]; // defaults to Optima Tech
    
    const newJob: Job = {
      ...jobData,
      id: `job-${Date.now()}`,
      companyId: associatedCompany.id,
      companyName: associatedCompany.name,
      companyLogo: associatedCompany.logo,
      createdAt: new Date().toISOString(),
      isActive: true
    };

    setJobs(prev => [newJob, ...prev]);

    // Track activity
    const activityMsg = `Nouvelle offre d'emploi publiée : "${newJob.title}" chez ${newJob.companyName}`;
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      type: 'new_job',
      message: activityMsg,
      createdAt: 'À l\'instant'
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  const updateJob = (jobId: string, jobData: Partial<Job>) => {
    if (!currentUser || currentUser.role !== 'recruiter') return;

    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, ...jobData } : j));
  };

  const deleteJob = (jobId: string) => {
    if (!currentUser || currentUser.role !== 'recruiter') return;

    setJobs(prev => prev.filter(j => j.id !== jobId));
    // Cascade delete applications
    setApplications(prev => prev.filter(app => app.jobId !== jobId));
  };

  const updateApplicationStatus = (applicationId: string, status: ApplicationStatus) => {
    if (!currentUser || currentUser.role !== 'recruiter') return;

    let appToUpdate: Application | undefined;

    setApplications(prev => {
      return prev.map(app => {
        if (app.id === applicationId) {
          appToUpdate = { ...app, status };
          return appToUpdate;
        }
        return app;
      });
    });

    if (appToUpdate) {
      // Translate status into user friendly terms
      const statusLabels: Record<ApplicationStatus, string> = {
        'Received': 'Reçue',
        'InReview': 'En cours d\'analyse',
        'Interview': 'Entretien planifié',
        'Accepted': 'Acceptée',
        'Refused': 'Refusée'
      };

      // Notification for candidate
      const newNotifCand: Notification = {
        id: `notif-${Date.now()}`,
        userId: appToUpdate.candidateId,
        title: 'Mise à jour de candidature',
        message: `Votre candidature pour la position de "${appToUpdate.jobTitle}" chez ${appToUpdate.companyName} est maintenant passée au statut : ${statusLabels[status]}.`,
        isRead: false,
        createdAt: new Date().toISOString()
      };
      setNotifications(prev => [newNotifCand, ...prev]);

      // Activities log
      const actText = `Candidature de ${appToUpdate.candidateName} mise à jour : ${statusLabels[status]}`;
      const newActivity: Activity = {
        id: `act-${Date.now()}`,
        type: 'status_change',
        message: actText,
        createdAt: 'À l\'instant'
      };
      setActivities(prev => [newActivity, ...prev]);
    }
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    if (!currentUser) return;
    setNotifications(prev => prev.map(n => n.userId === currentUser.id ? { ...n, isRead: true } : n));
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      companies,
      jobs,
      candidates,
      applications,
      notifications,
      activities,
      login,
      signup,
      logout,
      updateCandidateProfile,
      applyToJob,
      createJob,
      updateJob,
      deleteJob,
      updateApplicationStatus,
      markNotificationAsRead,
      markAllNotificationsAsRead
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
