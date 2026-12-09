import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center bg-midnight-950 px-4 text-center">
      <div className="parchment ornate-frame relative max-w-md p-10">
        <h1 className="font-display text-3xl text-burgundy-800">Here Be Nothing</h1>
        <p className="mt-3 font-fell text-lg italic text-ink-soft">
          You&apos;ve wandered off the edge of the map. Iniquity says it was a shortcut. It was not a shortcut.
        </p>
        <Link href="/" className="mt-6 inline-block font-heading text-sm uppercase tracking-[0.2em] text-burgundy-700 underline">
          Return to the kingdom
        </Link>
      </div>
    </div>
  );
}
