import { Schema, model } from 'mongoose';

const eventSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    organization: { type: String },
    type: {
      type: String,
      enum: ['hackathon', 'internship', 'event', 'course'],
      required: true,
    },
    url: { type: String, required: true },
    startDate: { type: Date },
    endDate: { type: Date },
    tags: [String],
    language: { type: String, enum: ['en', 'hi'], default: 'en' },
  },
  { timestamps: true }
);

export default model('Event', eventSchema);
