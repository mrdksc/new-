import { useState } from 'react';
import ProtectedAction from '../components/ProtectedAction';
import ChallengeEnrollModal from '../components/ChallengeEnrollModal';

const sampleChallenges = [
  {
    id: 'C-1',
    title: 'Rare Disease Drug Response Predictive Modeling',
    summary: 'Build models to predict drug response using multi-omics.',
    rewards: 'Top-3: Grants + Co-authorship',
  },
  {
    id: 'C-2',
    title: 'Breast Cancer Subtype Segmentation',
    summary: 'Segment regions and infer subtypes from WSIs.',
    rewards: 'Top-5: Fellowship interviews',
  }
];

const leaderboard = [
  { name: 'Team Nova', score: 98 },
  { name: 'OncoVision', score: 95 },
  { name: 'DataCure', score: 93 },
  { name: 'BioBrains', score: 90 },
  { name: 'Cell-Seers', score: 86 },
  { name: 'ClinAI', score: 83 },
  { name: 'AetherLab', score: 81 },
  { name: 'MediMinds', score: 80 },
  { name: 'RareFind', score: 78 },
  { name: 'HelixAI', score: 76 }
];

export default function Challenges(){
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <section>
        <h1 className="text-2xl font-bold mb-4">Challenges</h1>
        <div className="grid md:grid-cols-3 gap-4">
          {sampleChallenges.map(ch => (
            <div key={ch.id} className="bg-card border border-border rounded-2xl shadow-soft p-4">
              <h3 className="font-semibold">{ch.title}</h3>
              <p className="text-sm text-muted">{ch.summary}</p>
              <p className="text-sm mt-2"><span className="font-medium">Rewards:</span> {ch.rewards}</p>
              <div className="mt-3 flex items-center gap-2">
                <ProtectedAction
                  label="Enroll"
                  className="px-3 py-2 rounded-xl bg-teal text-white hover:bg-teal-hover"
                  onAuthed={()=>{ setSelected(ch); setOpen(true); }}
                />
                <button className="px-3 py-2 rounded-xl border border-border bg-card">Connect</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold mb-3">Leaderboard (Top 10)</h2>
        <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
          <ol className="list-decimal pl-6 grid gap-1">
            {leaderboard.map((t, i)=>(
              <li key={i} className="flex items-center justify-between">
                <span>{t.name}</span>
                <span className="text-sm text-muted">{t.score}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ChallengeEnrollModal open={open} onClose={()=>setOpen(false)} challenge={selected || {}} />
    </div>
  );
}
