import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    linkedinId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    resumeUrl: { type: String },
    skills: [String], // parsed skills from resume or manual entry
    completedSkills: [String],
    interests: [String],
    language: { type: String, enum: ['en', 'hi'], default: 'en' },
  },
  { timestamps: true }
);

export default model('User', userSchema);
