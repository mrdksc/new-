import { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

export default function TrialsList({ type }) {
  const [filters, setFilters] = useState({ phase:'', status:'', distance:'', biomarkers:'' });
  const [trials, setTrials] = useState([]);
  const { user } = useAuth();

  useEffect(()=>{
    async function load(){
      const q = new URLSearchParams({ type, ...filters });
      const res = await fetch('/api/trials?'+q.toString());
      const data = await res.json();
      setTrials(data.trials || []);
    }
    load();
  }, [type, filters]);

  const exportCsv = async () => {
    const res = await fetch('/api/export/trials', {
      method:'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ type, ...filters })
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trials_${type}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <span className="font-semibold">Clinical Trials</span>
        <div className="flex items-center gap-2 text-sm">
          <select className="border border-border rounded-xl px-2 py-1 bg-white" value={filters.phase} onChange={(e)=>setFilters(f=>({...f, phase:e.target.value}))}>
            <option value="">Phase</option>
            <option>Phase I</option><option>Phase II</option><option>Phase III</option>
          </select>
          <select className="border border-border rounded-xl px-2 py-1 bg-white" value={filters.status} onChange={(e)=>setFilters(f=>({...f, status:e.target.value}))}>
            <option value="">Status</option>
            <option>Recruiting</option><option>Active, not recruiting</option><option>Enrolling by invitation</option>
          </select>
          <input className="border border-border rounded-xl px-2 py-1" placeholder="Distance (km)" value={filters.distance} onChange={(e)=>setFilters(f=>({...f, distance:e.target.value}))} />
          <input className="border border-border rounded-xl px-2 py-1" placeholder="Biomarkers" value={filters.biomarkers} onChange={(e)=>setFilters(f=>({...f, biomarkers:e.target.value}))} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={exportCsv} className="px-3 py-2 rounded-xl border border-border bg-mint hover:bg-bg">Export CSV</button>
        </div>
      </div>
      <div className="grid gap-3">
        {trials.map(t=>(
          <div key={t.id} className="border border-border rounded-2xl p-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h4 className="font-semibold">{t.title}</h4>
                <p className="text-sm text-muted">{t.phase} • {t.status}</p>
              </div>
              <div className="text-sm">
                <button
                  className="px-3 py-2 rounded-xl bg-teal text-white hover:bg-teal-hover"
                  onClick={()=>alert('Contact: '+t.contact)}
                >Contact</button>
              </div>
            </div>
            <ul className="list-disc pl-5 text-sm my-2">
              {(t.inclusion||[]).slice(0,2).map((b,i)=>(<li key={i}>{b}</li>))}
            </ul>
            <p className="text-sm"><span className="font-medium">Site:</span> {t.site}</p>
          </div>
        ))}
        {trials.length===0 && <p className="text-sm text-muted">No trials found for current filters.</p>}
      </div>
    </div>
  );
}
