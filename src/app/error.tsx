"use client";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-midnight-950 px-4 text-center">
      <div className="parchment ornate-frame relative max-w-md p-10">
        <h1 className="font-display text-3xl text-burgundy-800">A Spell Misfired</h1>
        <p className="mt-3 font-fell text-lg italic text-ink-soft">
          Something went wrong. (It was probably the goose.) Your progress is saved in this browser, so nothing is lost.
        </p>
        {error.digest && <p className="mt-2 font-mono text-xs text-ink-soft">Ref: {error.digest}</p>}
        <button onClick={reset} className="mt-6 border border-burgundy-700 bg-burgundy-700 px-5 py-2 font-heading text-sm uppercase tracking-[0.2em] text-gold-200">
          Try the spell again
        </button>
      </div>
    </div>
  );
}
