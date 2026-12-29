"use client";
import { useState } from "react";
import Image from "next/image";

export default function QrisZoom() {
  const [zoom, setZoom] = useState(false);
  return (
    <div className="mt-5">
      <button onClick={() => setZoom(true)} className="block w-36 overflow-hidden rounded-2xl border border-rose bg-white p-1">
        <Image src="/images/donation-qris.png" alt="QRIS donasi Dearly" width={400} height={400} className="h-auto w-full" />
      </button>
      <p className="mt-2 text-xs text-ink/60">Scan to Support Dearly</p>
      {zoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-6" onClick={() => setZoom(false)}>
          <Image src="/images/donation-qris.png" alt="QRIS donasi Dearly" width={800} height={800} className="max-h-[90vh] w-auto rounded-3xl bg-white" />
        </div>
      )}
    </div>
  );
}
