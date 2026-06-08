/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'candidate' | 'recruiter';
  createdAt: string;
}

export interface CandidateExperience {
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface CandidateEducation {
  school: string;
  degree: string;
  year: string;
}

export interface Candidate {
  userId: string;
  title: string;
  bio: string;
  skills: string[];
  location: string;
  experiences: CandidateExperience[];
  education: CandidateEducation[];
  cvName: string | null;
  cvDataUrl: string | null; // Simulates the uploaded file as a data URI or local representation
}

export interface Recruiter {
  userId: string;
  companyId: string;
  position: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  sector: string;
  location: string;
  description: string;
  website: string;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  location: string;
  contractType: 'CDI' | 'CDD' | 'Stage' | 'Freelance' | 'Alternance';
  sector: string;
  salary: string;
  description: string;
  requirements: string[];
  createdAt: string;
  isActive: boolean;
}

export type ApplicationStatus = 'Received' | 'InReview' | 'Interview' | 'Accepted' | 'Refused';

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  candidateId: string; // references User.id
  candidateName: string;
  candidateEmail: string;
  candidateTitle: string; // e.g. "Ingénieur Frontend"
  coverLetter: string;
  status: ApplicationStatus;
  appliedAt: string;
  cvName: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'apply' | 'new_job' | 'status_change';
  message: string;
  createdAt: string;
}
