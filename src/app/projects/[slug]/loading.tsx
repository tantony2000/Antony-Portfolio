export default function Loading() {
  return (
    <div role="status" className="wrap min-h-[85svh] pt-36 pb-24">
      <span className="sr-only">Loading case study…</span>
      <div aria-hidden="true" className="mt-10 grid gap-12 md:grid-cols-2 motion-safe:animate-pulse">
        <div className="space-y-5">
          <div className="h-4 w-2/5 rounded bg-raised" />
          <div className="h-16 w-5/6 rounded-xl bg-raised" />
          <div className="h-16 w-3/4 rounded-xl bg-raised" />
          <div className="h-4 rounded bg-panel" />
          <div className="h-4 w-4/5 rounded bg-panel" />
        </div>
        <div className="aspect-[1.45] rounded-2xl bg-panel" />
      </div>
    </div>
  );
}
