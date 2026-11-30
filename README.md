# Mirror Mile Auto Detailing

React + TypeScript + Vite + React Router. Atomic Design components. Frontend only.

## Run

Use Node 22+, then yarn install and yarn dev. Open http://localhost:5173. Run yarn build for type checking and production output, yarn format for formatting.

## Configuration

Edit src/data/config.ts for your verified phone, email, Facebook and Google profile. Edit src/data/packages.ts for verified prices and services. The reference design uses example prices and reviews; these have not been treated as real business facts.

The public home page reproduces the supplied screenshot layout. Images in public/images are low-resolution crops of the supplied references (replace with original full-resolution assets before publishing). The typeface is an approximation loaded from Google Fonts with fallbacks.

Public routes: /, /services, /packages, /reviews, /contact and /projects/:projectId. The portfolio lives at /#work; /gallery redirects there. Owner routes: /login, /admin and /admin/inquiries (not linked from public navigation). Home navigation uses React Router links with section hashes. Configure host SPA fallback.

Gallery uploads are stored in IndexedDB in the current browser. Existing localStorage projects are imported on first use. Owner access is a development-only demo, not real authentication. Google review UI is ready but live reviews require future integration. In production, the quote form prepares a message, opens an email draft if configured, or lets customers copy the request and open Instagram; it does not automatically transmit submissions. The demo login is disabled in production builds.

## Component organization

Shared components (previously atoms and molecules) live in `src/components/general`, and page sections in `src/components/organisms`. Each component, page, template and application entry has a named folder containing its TSX and colocated CSS. `src/main/Main.css` contains shared typography, tokens, reset and layout utilities. Styles are ordinary CSS, not CSS Modules.

## Local owner dashboard

Run `yarn dev` and open http://localhost:5173/login directly.

- Demo username: `admin`
- Demo password: `mirror-mile-demo`

These values are public demo values, not real credentials. Do not use a real password.
The local session is held in sessionStorage; /admin redirects to /login when signed out.
Production builds disable owner login until a real authentication provider is integrated.

Create or edit projects with a title, description and up to 30 photos or videos. Use separate Before and After upload areas (both required); optional Detail uploads and featured media are supported. Photos (JPEG, PNG, WebP, up to 20 MB each) are resized to 1600 pixels maximum. Videos (MP4 or WebM, up to 100 MB each) are stored as original Blobs, not transcoded; playback depends on browser codec support. Existing before/after projects remain compatible. Saved projects appear in the homepage carousel, with playable video previews and dedicated project pages. Projects can be edited or deleted in the dashboard. IndexedDB storage is browser/origin-specific and subject to browser quotas and eviction. It does not publish images to other devices or visitors. A backend or managed storage and authentication service is required for that.

## Local inquiry inbox

In development, submit the quote form using sample data. Open /admin/inquiries after demo login to see the inquiry, search/filter it, update its status or delete it. The owner navbar is shared by both admin routes. Inquiry data persists in localStorage on the same browser and origin; other devices cannot access it. Production quote submissions retain the existing email/Instagram handoff and do not store inquiries locally. Real customer data must use a secure backend.

## Google reviews

The Google profile is configured in src/data/config.ts. The public carousel uses src/data/googleReviews.ts and does not limit the number of entries. Each genuine review may include its exact Google Maps share URL in reviewUrl; clicking the card opens that original review. The url field separately links to the reviewer's profile. No review content or rating is populated until verified data is available. To obtain all reviews automatically, an authorized Google Business Profile integration is needed; Places API returns at most five reviews. No credentials are committed. Review content must comply with applicable Google attribution and display requirements.
