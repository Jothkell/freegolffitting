"use client";
import { useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE!;

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setStatus("Requesting upload slot...");

    try {
      const meta = { club_type: "7i", view_type: "face_on" };
      const res = await fetch(`${API_BASE}/upload`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(meta) });
      if (!res.ok) throw new Error("Upload endpoint unavailable");
      const { submission_id, upload } = await res.json();

      const formData = new FormData();
      Object.entries(upload.fields).forEach(([k, v]) => formData.append(k, String(v)));
      formData.append("file", file);
      setStatus("Uploading video...");
      const up = await fetch(upload.url, { method: "POST", body: formData });
      if (!up.ok) throw new Error("S3 upload failed");

      setStatus("Starting processing...");
      const j = await fetch(`${API_BASE}/jobs`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ submission_id }) }).then(r => r.json());

      let job = j;
      setStatus("Processing...");
      for (let i = 0; i < 60; i++) {
        await new Promise(r => setTimeout(r, 3000));
        const jr = await fetch(`${API_BASE}/jobs/${job.job_id}`);
        if (!jr.ok) continue;
        job = await jr.json();
        if (job.status === "done") { window.location.href = `/report/${job.report_id}`; return; }
        if (job.status === "error") { setStatus("Error processing video"); return; }
      }
      setStatus("Still processing; we will email you when ready.");
    } catch (e:any) {
      setStatus(e.message || "Error during upload");
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-4">Upload a swing</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input type="file" accept="video/*" onChange={(e)=> setFile(e.target.files?.[0] ?? null)} className="block w-full" />
        <button className="btn" disabled={!file}>Submit</button>
      </form>
      {status && <p className="mt-4 text-neutral-300">{status}</p>}
    </div>
  );
}
