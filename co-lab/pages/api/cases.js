import fs from 'fs';
import path from 'path';

const storePath = path.join(process.cwd(), 'data', 'cases.json');

export default function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const rows = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
      return res.status(200).json({ cases: rows });
    } catch {
      return res.status(200).json({ cases: [] });
    }
  }
  if (req.method === 'POST') {
    const body = req.body || {};
    let rows = [];
    try { rows = JSON.parse(fs.readFileSync(storePath, 'utf-8')); } catch {}
    const row = { id: String(Date.now()), ...body, created_at: new Date().toISOString() };
    rows.push(row);
    fs.writeFileSync(storePath, JSON.stringify(rows, null, 2));
    return res.status(200).json({ ok: true, id: row.id });
  }
  return res.status(405).json({ error: 'Method not allowed' });
}
