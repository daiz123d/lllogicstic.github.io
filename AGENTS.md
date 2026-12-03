# KLD website

- The corporate homepage is the primary entrance. The existing planning tool lives at `/tools/3d-packing/`.
- Public website copy is in `content/corporate.ts`. Update approved company details and Sales links in `content/company.ts`. Edit corresponding English, Vietnamese, and Simplified Chinese content together. Only list company services, corridors, contact details, certifications, and claims that KLD has confirmed for publication.
- The homepage and `/company-profile/` show selected photos from the KLD presentation dated 2026-09-19. Manage captions in `content/operations-gallery.ts`. Keep license plates, identifiable personal details and operational screens out of public assets.
- Keep corporate styles separate from the packing workspace. Preserve the existing packing storage key and the origin used in production, so existing browser sessions can reopen their data.
- Store approved web images under `public/images/` and document their provenance. Keep customer data and credentials out of the repository.
- Use `npm run build` to produce `out/`. The current preview branch stays local until KLD approves publication. Production uses root-relative asset paths for the custom domain.
