import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { type='breast' } = req.body || {};
  const file = path.join(process.cwd(), 'data', 'trials', `${type}.json`);
  let trials = [];
  try { trials = JSON.parse(fs.readFileSync(file, 'utf-8')); } catch {}

  const headers = ['id','title','phase','status','site','contact'];
  const rows = [headers.join(',')].concat(
    trials.map(t => headers.map(h => `"${String(t[h]||'').replace('"','""')}"`).join(','))
  ).join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="trials_${type}.csv"`);
  res.send(rows);
}
