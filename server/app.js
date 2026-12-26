import express from 'express';
import cors from 'cors';
import { inquirySchema } from './validation.js';

export function createApp({ Inquiry, adminToken = process.env.ADMIN_TOKEN, clientOrigin = process.env.CLIENT_ORIGIN }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: clientOrigin || true }));
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.post('/api/inquiries', async (req, res, next) => {
    const parsed = inquirySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Please check the highlighted fields.', details: parsed.error.flatten().fieldErrors });
    try {
      const inquiry = await Inquiry.create(parsed.data);
      return res.status(201).json({ id: inquiry.id, message: 'Your project brief is in. We’ll be in touch soon.' });
    } catch (error) { return next(error); }
  });
  app.get('/api/admin/inquiries', async (req, res, next) => {
    if (!adminToken || req.get('authorization') !== `Bearer ${adminToken}`) return res.status(401).json({ error: 'Unauthorized.' });
    try {
      const inquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(200).lean();
      return res.json({ inquiries });
    } catch (error) { return next(error); }
  });
  app.use((error, _req, res, _next) => {
    if (error?.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON request.' });
    console.error('API error:', error.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  });
  return app;
}
