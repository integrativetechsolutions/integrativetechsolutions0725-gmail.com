import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import jwt from 'jsonwebtoken';
import { contactEmail, CONTACT_EMAIL } from '../src/publicContact.js';
import { mergeSettingsDraft } from '../../client/src/admin/settingsDraft.js';

// Isolated route harness: no production credentials or database connections.
process.env.MONGODB_URI = 'mongodb://127.0.0.1/unused-settings-test';
process.env.ADMIN_EMAIL = 'admin@example.test';
process.env.ADMIN_PASSWORD = 'local-test-password-only';
process.env.JWT_SECRET = 'local-settings-test-secret-at-least-32-characters';
const { Settings } = await import('../src/models/Settings.js');
const { default: settingsRoutes } = await import('../src/routes/settings.js');

test('settings preserve admin choices through save, refresh and public read', async t => {
  let values = { email: CONTACT_EMAIL, linkedin: '', analyticsId: 'G-PPDL5VBG2L', phone: '+91 92521 72052' };
  const originalFind = Settings.findOne;
  const originalUpdate = Settings.findOneAndUpdate;
  Settings.findOne = async () => ({ values: { ...values } });
  Settings.findOneAndUpdate = async (_filter, update) => {
    for (const [key, value] of Object.entries(update.$set)) values[key.slice('values.'.length)] = value;
    return { values: { ...values } };
  };
  const app = express();
  app.use(express.json());
  app.use('/settings', settingsRoutes);
  const server = await new Promise(resolve => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
  t.after(() => { server.close(); Settings.findOne = originalFind; Settings.findOneAndUpdate = originalUpdate; });
  const base = `http://127.0.0.1:${server.address().port}/settings`;
  const token = jwt.sign({ email: process.env.ADMIN_EMAIL, role: 'admin' }, process.env.JWT_SECRET, { issuer: 'its-admin', expiresIn: '5m' });
  const put = (body, authorized = true) => fetch(base, { method: 'PUT', headers: { 'Content-Type': 'application/json', ...(authorized ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });

  await t.test('rejects unauthenticated writes', async () => {
    assert.equal((await put({ email: 'other@example.com' }, false)).status, 401);
    assert.equal(values.email, CONTACT_EMAIL);
  });
  await t.test('saves Gmail and normalizes LinkedIn without clearing unrelated settings', async () => {
    const response = await put({ email: 'integrativetechsolutions0725@gmail.com', linkedin: 'www.linkedin.com/company/example-studio' });
    assert.equal(response.status, 200);
    const saved = await response.json();
    const published = await (await fetch(base)).json();
    assert.equal(published.email, 'integrativetechsolutions0725@gmail.com');
    assert.equal(published.linkedin, 'https://www.linkedin.com/company/example-studio');
    assert.deepEqual(published, saved);
    assert.equal(saved.analyticsId, 'G-PPDL5VBG2L');
    assert.equal(saved.phone, '+91 92521 72052');
  });
  await t.test('rejects invalid links without modifying stored values', async () => {
    const before = { ...values };
    for (const linkedin of ['javascript:alert(1)', 'https://linkedin.com.attacker.test/company/test', 'My Company']) {
      const response = await put({ email: 'changed@example.com', linkedin });
      assert.equal(response.status, 400);
      assert.match((await response.json()).error, /LinkedIn/);
      assert.deepEqual(values, before);
    }
  });
  await t.test('honors deliberate clearing and domain email changes', async () => {
    assert.equal((await put({ email: 'hello@integrativetechsolutions.io', linkedin: '' })).status, 200);
    assert.equal((await (await fetch(base)).json()).email, 'hello@integrativetechsolutions.io');
    assert.equal((await put({ email: '' })).status, 200);
    assert.equal((await (await fetch(base)).json()).email, '');
  });
});

test('background refresh preserves typed and cleared fields while updating untouched fields', () => {
  const current = { email: 'new@example.com', linkedin: '', phone: 'old' };
  const latest = { email: 'old@example.com', linkedin: 'https://linkedin.com/company/old', phone: 'new' };
  assert.deepEqual(mergeSettingsDraft(current, latest, new Set(['email', 'linkedin'])), { ...current, phone: 'new' });
  assert.deepEqual(mergeSettingsDraft(current, latest, new Set()), latest);
});

test('email fallback never replaces a saved address or intentionally empty value', () => {
  assert.equal(contactEmail(undefined), CONTACT_EMAIL);
  for (const email of ['', 'integrativetechsolutions0725@gmail.com', 'new@gmail.com', 'hello@example.com']) assert.equal(contactEmail(email), email);
});
