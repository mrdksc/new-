export const config = {
  api: {
    bodyParser: false,
  },
};

import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

function pickType(name, provided) {
  const n = (name || '').toLowerCase();
  const p = (provided || '').toLowerCase();
  if (p.includes('breast') || p==='breast') return 'breast';
  if (p.includes('lung') || p==='lung') return 'lung';
  if (n.includes('breast')) return 'breast';
  if (n.includes('lung')) return 'lung';
  return 'breast'; // default
}

function seededNotes(type, cancer_present){
  const diag = [
    "High-density atypical nuclei in highlighted regions.",
    "Texture heterogeneity consistent with known patterns.",
    "Consider re-scan if focus blur persists."
  ];
  const chemo = type==='breast' ? [
    "ER/PR patterns suggest better response with standard regimens.",
    "Lower stromal infiltration observed in key areas.",
    "Recommend genomic panel confirmation where available."
  ]:[
    "EGFR-like features hint at TKI sensitivity; confirm via testing.",
    "Immune-rich microenvironment may aid IO combos.",
    "Cross-check smoking history for regimen selection."
  ];
  if (!cancer_present) diag[0] = "No malignant regions detected at decision threshold.";
  return { diagnosis: diag, chemo };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const form = formidable({ multiples: false });
  form.parse(req, (err, fields, files) => {
    if (err) return res.status(400).json({ error: 'Upload failed' });
    const f = files.file;
    if (!f) return res.status(400).json({ error: 'No file' });
    const cancerType = pickType(f.originalFilename, fields.cancer_type);
    const isBreast = cancerType === 'breast';

    const cancer_present = true;
    const confidence = isBreast ? 0.91 : 0.88;
    const chemo_responsive = isBreast ? "Likely" : "Not likely";
    const risk_score = isBreast ? 42 : 71;
    const heatmap_url = isBreast ? "/sample/heatmap_breast.png" : "/sample/heatmap_lung.png";
    const hotspots = [{x:80,y:50,w:60,h:60},{x:140,y:90,w:50,h:50},{x:30,y:110,w:40,h:40}];
    const llm_notes = seededNotes(cancerType, cancer_present);

    return res.status(200).json({
      cancer_present,
      confidence,
      chemo_responsive,
      risk_score,
      cancer_type: cancerType,
      heatmap_url,
      hotspots,
      llm_notes
    });
  });
}
