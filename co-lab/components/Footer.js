export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-mint">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-muted">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p>&copy; {new Date().getFullYear()} Co-Lab.</p>
          <p className="font-medium">
            Research/Education only — Not a medical device.
          </p>
        </div>
      </div>
    </footer>
  );
}
