export default function ChallengeEnrollModal({ open, onClose, challenge }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="bg-card border border-border rounded-2xl shadow-soft max-w-2xl w-full p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-lg">{challenge.title}</h3>
            <p className="text-sm text-muted">{challenge.summary}</p>
          </div>
          <button className="px-3 py-1 rounded-xl border border-border" onClick={onClose}>Close</button>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-4 text-sm">
          <section>
            <h4 className="font-semibold mb-1">Quick facts</h4>
            <ul className="list-disc pl-5">
              <li>Type: Modeling</li>
              <li>Stages: 2 + Finale</li>
              <li>Track: Research</li>
            </ul>
          </section>
          <section>
            <h4 className="font-semibold mb-1">Eligibility</h4>
            <ul className="list-disc pl-5">
              <li>Open to researchers</li>
              <li>Use de-identified data</li>
            </ul>
          </section>
          <section>
            <h4 className="font-semibold mb-1">Stages & Timelines</h4>
            <p>Phase 1 (2 weeks) → Phase 2 (2 weeks) → Finale (1 week)</p>
          </section>
          <section>
            <h4 className="font-semibold mb-1">About</h4>
            <p>Predict drug response for rare disease cohorts.</p>
          </section>
          <section>
            <h4 className="font-semibold mb-1">Important dates</h4>
            <ul className="list-disc pl-5">
              <li>Kickoff: Oct 1</li>
              <li>Final: Nov 15</li>
            </ul>
          </section>
          <section>
            <h4 className="font-semibold mb-1">Rewards & Prizes</h4>
            <p>Top-3: Grants + Co-authorship opportunity.</p>
          </section>
        </div>
        <div className="sticky bottom-0 pt-4 mt-2 flex items-center gap-2">
          <button className="px-3 py-2 rounded-xl bg-teal text-white hover:bg-teal-hover">Register</button>
          <button className="px-3 py-2 rounded-xl border border-border bg-mint">Enrolled</button>
          <button className="px-3 py-2 rounded-xl border border-border bg-card">Connect</button>
          <button className="px-3 py-2 rounded-xl border border-border bg-card">Share</button>
        </div>
      </div>
    </div>
  );
}
