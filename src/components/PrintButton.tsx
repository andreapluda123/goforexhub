"use client";

export default function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90">
      {label}
    </button>
  );
}
