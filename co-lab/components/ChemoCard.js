export default function ChemoCard({ chemo_responsive, notes }) {
  return (
    <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
      <h3 className="font-semibold text-lg mb-2">Chemo Response</h3>
      <p className="mb-2"><span className="font-medium">Prediction:</span> {chemo_responsive}</p>
      <ul className="list-disc pl-5 text-sm text-muted">
        {notes?.map((n,i)=>(<li key={i}>{n}</li>))}
      </ul>
    </div>
  );
}
