export default function Loading() {
  return (
    <div className="section-pad" role="status" aria-live="polite">
      <div className="page-shell max-w-xl">
        <p className="eyebrow mb-3">Chargement</p>
        <p className="font-serif text-2xl text-stone">Un instant…</p>
      </div>
    </div>
  );
}
