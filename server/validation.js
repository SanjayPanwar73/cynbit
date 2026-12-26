import { z } from 'zod';

export const inquirySchema = z.object({
  category: z.enum(['web-app', 'mobile-app', 'ai-data', 'cloud-devops', 'design', 'other']),
  description: z.string().trim().min(30, 'Please add at least 30 characters about your project.').max(4000),
  requirements: z.array(z.string().trim().min(1)).max(12).default([]),
  timeline: z.enum(['asap', '1-3-months', '3-6-months', 'flexible']),
  budget: z.enum(['under-10k', '10-25k', '25-50k', '50k-plus', 'undecided']),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional().default(''),
  phone: z.string().trim().max(40).optional().default('')
});
