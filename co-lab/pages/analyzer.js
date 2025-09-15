import { useEffect, useMemo, useState } from 'react';
import UploadBox from '../components/UploadBox';
import DiagnosisCard from '../components/DiagnosisCard';
import ChemoCard from '../components/ChemoCard';
import RiskCard from '../components/RiskCard';
import ImageViewer from '../components/ImageViewer';
import TrialsList from '../components/TrialsList';
import Toast from '../components/Toast';
import ProtectedAction from '../components/ProtectedAction';
import { useAuth } from '../components/AuthContext';

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [res, setRes] = useState(null);
  const [toast, setToast] = useState('');
  const [selType, setSelType] = useState('');
  const { user } = useAuth();

  useEffect(()=>{
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreview('');
    }
  }, [file]);

  const submit = async () => {
    if (!file) return;
    setToast('Analysis started…');
    const fd = new FormData();
    fd.append('file', file);
    if (selType) fd.append('cancer_type', selType);
    const res = await fetch('/api/analyze', { method: 'POST', body: fd });
    const data = await res.json();
    setRes(data);
    setSelType(data.cancer_type || '');
    setToast('Analysis complete');
  };

  const saveCase = async () => {
    if (!res) return;
    const body = {
      summary: {
        cancer_present: res.cancer_present,
        confidence: res.confidence,
        chemo_responsive: res.chemo_responsive,
        risk_score: res.risk_score,
        cancer_type: res.cancer_type
      }
    };
    const r = await fetch('/api/cases', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)});
    const d = await r.json();
    setToast(d.ok ? 'Case saved' : 'Save failed');
  };

  const createChallenge = () => {
    setToast('Challenge created from this case');
  };

  const inferredType = useMemo(()=>{
    if (res?.cancer_type) return res.cancer_type;
    return selType || '';
  }, [res, selType]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {!file && (
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl shadow-soft p-6">
            <h1 className="text-2xl font-bold mb-3">Analyzer</h1>
            <p className="text-sm text-muted mb-4">Upload → Analyze → Trials → Collaborate</p>
            <UploadBox onFile={setFile} />
            <div className="mt-4 flex gap-2">
              <button onClick={submit} className="px-4 py-2 rounded-2xl bg-teal text-white hover:bg-teal-hover" disabled>Analyze</button>
              <p className="text-sm text-muted mt-2">Select a file to enable analysis.</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl shadow-soft p-6">
            <h3 className="font-semibold mb-2">Before you begin</h3>
            <ol className="list-decimal pl-6 text-sm text-muted space-y-1">
              <li>Ensure the image is de-identified.</li>
              <li>Supported formats: PNG/JPEG/WSI</li>
              <li>Results are for research/education only.</li>
            </ol>
            <p className="mt-4 text-sm text-muted">All outputs show the disclaimer: Research/Education only—Not a medical device.</p>
          </div>
        </section>
      )}

      {file && !res && (
        <section className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
              <h3 className="font-semibold mb-3">Preview</h3>
              <img src={preview} alt="Preview" className="w-full h-80 object-contain bg-white rounded-xl border border-border" />
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <span>Known cancer type?</span>
                  <select className="border border-border rounded-xl px-2 py-1" value={selType} onChange={(e)=>setSelType(e.target.value)}>
                    <option value="">Auto-detect</option>
                    <option value="breast">Breast</option>
                    <option value="lung">Lung</option>
                  </select>
                </div>
                <button onClick={submit} className="px-4 py-2 rounded-2xl bg-teal text-white hover:bg-teal-hover">Analyze</button>
              </div>
            </div>
          </div>
          <div>
            <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
              <h3 className="font-semibold mb-2">During analysis</h3>
              <p className="text-sm text-muted">Progress indicator and skeletons will appear. You’ll get a toast when done.</p>
            </div>
          </div>
        </section>
      )}

      {res && (
        <section className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 grid gap-6">
            <div className="grid md:grid-cols-3 gap-4">
              <DiagnosisCard cancer_present={res.cancer_present} confidence={res.confidence} notes={res.llm_notes?.diagnosis} />
              <ChemoCard chemo_responsive={res.chemo_responsive} notes={res.llm_notes?.chemo} />
              <RiskCard risk={res.risk_score} />
            </div>

            <ImageViewer
              baseUrl={preview}
              heatmapUrl={res.heatmap_url}
              maskUrl={res.cancer_type==='breast' ? '/sample/mask_breast.png' : '/sample/mask_lung.png'}
              hotspots={res.hotspots}
            />

            <div className="bg-card border border-border rounded-2xl shadow-soft p-4 text-sm text-muted">
              Research/Education only — Not a medical device.
            </div>
          </div>
          <div className="grid gap-4">
            <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Actions</h3>
                <span className="text-xs text-muted">Login required</span>
              </div>
              <div className="mt-3 grid gap-2">
                <ProtectedAction
                  label="Save Case"
                  className="px-3 py-2 rounded-xl bg-teal text-white hover:bg-teal-hover"
                  onAuthed={saveCase}
                />
                <ProtectedAction
                  label="Create Challenge from this case"
                  className="px-3 py-2 rounded-xl border border-border bg-card"
                  onAuthed={createChallenge}
                />
              </div>
            </div>
            <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Cancer Type</h3>
                <select className="border border-border rounded-xl px-2 py-1" value={inferredType} onChange={(e)=>setSelType(e.target.value)}>
                  <option value="breast">Breast</option>
                  <option value="lung">Lung</option>
                </select>
              </div>
              <p className="text-sm text-muted mt-2">Trials auto-filter by cancer type.</p>
            </div>
            <TrialsList type={inferredType || 'breast'} />
          </div>
        </section>
      )}

      <Toast message={toast} show={!!toast} onClose={()=>setToast('')} />
    </div>
  );
}
