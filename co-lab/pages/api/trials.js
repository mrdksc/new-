import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  const { type='breast', phase='', status='', distance='', biomarkers='' } = req.query;
  const file = path.join(process.cwd(), 'data', 'trials', `${type}.json`);
  let trials = [];
  try {
    trials = JSON.parse(fs.readFileSync(file, 'utf-8'));
  } catch {}
  // naive filters
  if (phase) trials = trials.filter(t => (t.phase || '').toLowerCase() === phase.toLowerCase());
  if (status) trials = trials.filter(t => (t.status || '').toLowerCase() === status.toLowerCase());
  // distance/biomarkers ignored in mock but preserved for API shape
  res.status(200).json({ trials });
}
