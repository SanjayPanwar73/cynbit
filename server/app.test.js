import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app.js';

async function withServer(run) {
  const records = [];
  const Inquiry = {
    create: async (data) => { const item = { ...data, id: 'test-id', createdAt: new Date() }; records.push(item); return item; },
    find: () => ({ sort: () => ({ limit: async () => records }) })
  };
  const server = createApp({ Inquiry, adminToken: 'test-secret' }).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  try { await run(`http://127.0.0.1:${server.address().port}`); } finally { server.close(); }
}
const valid = { category: 'web-app', description: 'A customer portal for our growing operations team.', timeline: '1-3-months', budget: '10-25k', name: 'Sam Example', email: 'sam@example.com' };

test('accepts a valid project inquiry', () => withServer(async (base) => {
  const response = await fetch(`${base}/api/inquiries`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(valid) });
  assert.equal(response.status, 201); assert.equal((await response.json()).id, 'test-id');
}));
test('rejects invalid email and short description', () => withServer(async (base) => {
  const response = await fetch(`${base}/api/inquiries`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...valid, email: 'bad', description: 'tiny' }) });
  assert.equal(response.status, 400); assert.ok((await response.json()).details.email);
}));
test('protects the admin inquiry list', () => withServer(async (base) => {
  const response = await fetch(`${base}/api/admin/inquiries`); assert.equal(response.status, 401);
}));
