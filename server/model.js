import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  category: { type: String, required: true }, description: { type: String, required: true },
  requirements: { type: [String], default: [] }, timeline: { type: String, required: true },
  budget: { type: String, required: true }, name: { type: String, required: true },
  email: { type: String, required: true, index: true }, company: String, phone: String,
  status: { type: String, enum: ['new', 'reviewing', 'contacted', 'closed'], default: 'new' }
}, { timestamps: true });

export const Inquiry = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
