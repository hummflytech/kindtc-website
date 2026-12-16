import { Suspense } from "react";
import { connection } from "next/server";
import { NextStudio } from "next-sanity/studio";
import { sanityEnabled } from "@/lib/sanity/env";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

// The Studio is an admin tool with client-side routing: render it per request rather than prerendering.
async function DynamicMarker() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <Suspense fallback={null}>
        <DynamicMarker />
      </Suspense>
      {sanityEnabled ? <NextStudio config={config} /> : <NotConfigured />}
    </>
  );
}

function NotConfigured() {
  return (
    <main className="grid min-h-dvh place-items-center bg-ink p-8 text-white">
      <div className="max-w-xl">
        <h1 className="text-3xl font-semibold">The CMS isn&apos;t connected yet</h1>
        <p className="mt-4 text-white/70">
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (and optionally{" "}
          <code>NEXT_PUBLIC_SANITY_DATASET</code>) in your environment, then
          reload this page. Until then the website serves the content bundled in{" "}
          <code>src/content</code>. See README.md for the setup steps.
        </p>
      </div>
    </main>
  );
}
