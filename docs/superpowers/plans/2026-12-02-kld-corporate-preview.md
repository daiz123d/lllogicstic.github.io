# KLD Corporate Preview Implementation Plan

**Goal** — Put the KLD corporate site at the domain root and give the existing 3D Packing workspace its own public route.

**Architecture** — Keep one Next.js static export. Give the public website and packing workspace separate layouts and styles. Build homepage and China–Vietnam example pages in English, Vietnamese, and Simplified Chinese from checked-in content.

**Tech stack** — Next.js, React, TypeScript, CSS, and the existing packing engine.

1. Move the current workspace to `app/tools/3d-packing/`. Keep its original styles and storage key. Update the existing browser test entry points to the new route.
2. Build the preview from `content/corporate.ts` and shared components. Make the example route and the packing tool reachable from each homepage. Use draft labels for unconfirmed coverage and contact information.
3. Build `out/`, check language attributes, links, and asset paths at the root and nested pages. Open the exported site at a desktop and mobile width and verify the transition into the existing packing workflow.
4. Hand off a local preview and the isolated branch. Production publication requires subsequent approval of branding, services, routes, language and contact information.
