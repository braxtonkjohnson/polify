import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser } from '../types/index.js';

const politicalBeliefsSchema = new Schema({
  // Core Identity
  political_identity: {
    type: String,
    required: true,
    trim: true
  },
  identity_strength: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  political_party: {
    type: String,
    required: true,
    trim: true
  },
  
  // Social Issues
  abortion_access: {
    type: String,
    required: true,
    trim: true
  },
  same_sex_marriage: {
    type: String,
    required: true,
    trim: true
  },
  equality_importance: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  
  // Economic Policy
  tax_structure: {
    type: String,
    required: true,
    trim: true
  },
  welfare_stance: {
    type: String,
    required: true,
    trim: true
  },
  minimum_wage: {
    type: String,
    required: true,
    trim: true
  },
  
  // Security & Governance
  immigration_policy: {
    type: String,
    required: true,
    trim: true
  },
  gun_rights: {
    type: String,
    required: true,
    trim: true
  },
  global_affairs: {
    type: String,
    required: true,
    trim: true
  },
  
  // Environment & Technology
  climate_change: {
    type: String,
    required: true,
    trim: true
  },
  renewable_energy: {
    type: String,
    required: true,
    trim: true
  },
  tech_regulation: {
    type: String,
    required: true,
    trim: true
  },
  
  // Meta-Preferences
  news_source: {
    type: String,
    required: true,
    trim: true
  },
  media_trust: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  voting_preference: {
    type: String,
    required: true,
    trim: true
  }
}, { _id: false });

const userSchema = new Schema<IUser>({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot be more than 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  onboardingCompleted: {
    type: Boolean,
    default: false
  },
  politicalBeliefs: {
    type: politicalBeliefsSchema,
    required: false
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(enteredPassword: string): Promise<boolean> {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

export default mongoose.model<IUser>('User', userSchema);
