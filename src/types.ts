/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Architect {
  id: string;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  location: string;
  specialties: string[];
  bio: string;
  consultationFee: number; // in Toman
  projectsCount: number;
  portfolio: {
    title: string;
    image: string;
    category: string;
  }[];
  availableHours: string[];
}

export interface ProjectRegistration {
  id: string;
  projectType: string;
  area: number;
  city: string;
  district?: string;
  budget: number; // in Toman
  style: string;
  timeline: string;
  description: string;
  status: "pending" | "bidding" | "active" | "completed";
  bidsCount: number;
  createdAt: string;
}

export interface Bid {
  id: string;
  projectId: string;
  architectId: string;
  architectName: string;
  architectAvatar: string;
  architectRating: number;
  proposedPrice: number; // in Toman
  proposedDuration: number; // in days
  proposalText: string;
  createdAt: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  description: string;
  status: "upcoming" | "in_progress" | "pending_payment" | "completed";
  cost: number;
  dueDate: string;
}

export interface ActiveProject {
  id: string;
  registration: ProjectRegistration;
  assignedArchitect: Architect;
  contractSigned: boolean;
  signatureDate?: string;
  progressPercent: number;
  milestones: ProjectMilestone[];
  timelineEvents: {
    date: string;
    title: string;
    description: string;
    completed: boolean;
  }[];
}

export interface InvestmentSlide {
  id: number;
  title: string;
  subtitle: string;
  content: string[];
  visualType: "problem" | "solution" | "market_size" | "product_architecture" | "financials" | "roadmap" | "competitive" | "team" | "text";
  persianTitle: string;
}
