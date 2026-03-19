export default function Page() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className="space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">AI‑assisted, human‑reviewed golf fitting — free.</h1>
        <p className="text-neutral-300">Upload a short phone video. We return a rotatable 3‑D swing and a few key metrics.</p>
        <div className="flex gap-3">
          <a href="/upload" className="btn">Upload Swing</a>
          <a href="/report/demo" className="btn">View Demo</a>
        </div>
      </div>
      <div className="card p-4 h-[380px] flex items-center justify-center text-neutral-400">3‑D preview will render on report page.</div>
    </div>
  );
}
