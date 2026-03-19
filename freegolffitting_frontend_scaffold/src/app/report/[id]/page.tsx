import GM3DViewer from "@/components/GM3DViewer";

export default function ReportPage({ params }: { params: { id: string } }) {
  const { id } = params;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Report: {id}</h1>
      <GM3DViewer reportId={id} />
      <div className="card p-4 text-sm text-neutral-300">
        <p>This is a minimal demo. The viewer loads <code>{id}.gltf</code> and <code>{id}-metrics.json</code> from the CDN.</p>
      </div>
    </div>
  );
}
