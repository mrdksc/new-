function tag(score){
  if (score < 33) return 'LOW';
  if (score < 66) return 'MED';
  return 'HIGH';
}
export default function RiskCard({ risk }) {
  return (
    <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
      <h3 className="font-semibold text-lg mb-3">Risk Score</h3>
      <div className="flex items-center gap-3">
        <div className="w-full bg-mint rounded-full h-3 overflow-hidden">
          <div
            className="h-3 bg-teal"
            style={{width: `${risk}%`}}
            aria-valuemin={0} aria-valuemax={100} aria-valuenow={risk}
          />
        </div>
        <div className="text-sm font-semibold">{risk}/100</div>
        <span className="px-2 py-1 rounded-md border border-border bg-mint text-xs">{tag(risk)}</span>
      </div>
    </div>
  );
}
