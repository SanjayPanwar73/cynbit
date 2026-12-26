import 'dotenv/config';
import mongoose from 'mongoose';

const token = process.env.ADMIN_TOKEN;
if (!token || !process.env.MONGODB_URI) throw new Error('MONGODB_URI and ADMIN_TOKEN must be configured for the live check.');
const marker = `Cynbit live test ${Date.now()}`;
let createdId;
try {
  const submitted = await fetch('http://localhost:4000/api/inquiries', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ category: 'web-app', description: `${marker}: verifying the live inquiry save and admin read path.`, timeline: 'flexible', budget: 'undecided', name: 'Cynbit Integration Check', email: `cynbit-check-${Date.now()}@example.invalid`, company: marker })
  });
  const created = await submitted.json();
  if (!submitted.ok) throw new Error(`Submission returned ${submitted.status}: ${created.error || 'unknown error'}`);
  createdId = created.id;
  const listed = await fetch('http://localhost:4000/api/admin/inquiries', { headers: { authorization: `Bearer ${token}` } });
  const data = await listed.json();
  if (!listed.ok || !data.inquiries.some((item) => item._id === createdId || item.id === createdId)) throw new Error('Created inquiry was not present in the authorized admin list.');
  console.log('live_submit=passed; admin_read=passed');
} finally {
  if (createdId) {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    const result = await mongoose.connection.collection('inquiries').deleteOne({ _id: new mongoose.Types.ObjectId(createdId) });
    console.log(`test_record_cleanup=${result.deletedCount === 1 ? 'passed' : 'not_found'}`);
    await mongoose.disconnect();
  }
}
