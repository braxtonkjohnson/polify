import { Request } from 'express';
import { Document } from 'mongoose';

export interface IPoliticalBeliefs {
  // Core Identity
  political_identity: string;
  identity_strength: number;
  political_party: string;
  
  // Social Issues
  abortion_access: string;
  same_sex_marriage: string;
  equality_importance: number;
  
  // Economic Policy
  tax_structure: string;
  welfare_stance: string;
  minimum_wage: string;
  
  // Security & Governance
  immigration_policy: string;
  gun_rights: string;
  global_affairs: string;
  
  // Environment & Technology
  climate_change: string;
  renewable_energy: string;
  tech_regulation: string;
  
  // Meta-Preferences
  news_source: string;
  media_trust: number;
  voting_preference: string;
}

export interface IUser extends Document {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  onboardingCompleted: boolean;
  politicalBeliefs?: IPoliticalBeliefs;
  comparePassword(enteredPassword: string): Promise<boolean>;
  toJSON(): any;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthRequest extends Request {
  user?: IUser;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    onboardingCompleted: boolean;
    politicalBeliefs?: IPoliticalBeliefs;
  };
  token: string;
}

export interface OnboardingData {
  political_identity: string;
  identity_strength: number;
  political_party: string;
  abortion_access: string;
  same_sex_marriage: string;
  equality_importance: number;
  tax_structure: string;
  welfare_stance: string;
  minimum_wage: string;
  immigration_policy: string;
  gun_rights: string;
  global_affairs: string;
  climate_change: string;
  renewable_energy: string;
  tech_regulation: string;
  news_source: string;
  media_trust: number;
  voting_preference: string;
}
