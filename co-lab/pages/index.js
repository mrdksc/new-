import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <section className="bg-card border border-border rounded-2xl shadow-soft p-8">
        <h1 className="text-3xl font-bold text-teal-dark">Co-Lab</h1>
        <p className="mt-2 text-muted">Collaborative cancer analysis — fast, friendly, research-focused.</p>
        <div className="mt-6 flex gap-3 flex-wrap">
          <Link href="/analyzer" className="px-4 py-2 rounded-2xl bg-teal text-white hover:bg-teal-hover focus-ring">Analyze Pathology</Link>
          <Link href="/challenges" className="px-4 py-2 rounded-2xl bg-card border border-border hover:bg-mint focus-ring">Challenges & Leaderboard</Link>
        </div>
      </section>

      <section className="mt-8 grid md:grid-cols-4 gap-4">
        {[
          ["Upload", "Drag-and-drop your de-identified image."],
          ["Analyze", "Diagnosis & chemo response with notes."],
          ["Trials", "Auto-matched trials for breast/lung."],
          ["Collaborate", "Create challenges and connect."]
        ].map(([t,d])=> (
          <div key={t} className="bg-card border border-border rounded-2xl shadow-soft p-5">
            <h3 className="font-semibold">{t}</h3>
            <p className="text-sm text-muted mt-1">{d}</p>
          </div>
        ))}
      </section>

      <p className="mt-8 text-sm text-muted">
        For research/education only — Not a medical device.
      </p>
    </div>
  );
}
