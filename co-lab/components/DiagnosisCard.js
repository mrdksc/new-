export default function DiagnosisCard({ cancer_present, confidence, notes }) {
  return (
    <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
      <h3 className="font-semibold text-lg mb-2">Diagnosis</h3>
      <p className="mb-1"><span className="font-medium">Cancer:</span> {cancer_present ? 'Yes' : 'No'}</p>
      <p className="mb-2"><span className="font-medium">Confidence:</span> {(confidence*100).toFixed(1)}%</p>
      <ul className="list-disc pl-5 text-sm text-muted">
        {notes?.map((n,i)=>(<li key={i}>{n}</li>))}
      </ul>
    </div>
  );
}
