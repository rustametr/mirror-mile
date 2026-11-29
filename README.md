# Mirror Mile Auto Detailing

React + TypeScript + Vite + React Router. Atomic Design components. Frontend only.

## Run

Use Node 22+, then yarn install and yarn dev. Open http://localhost:5173. Run yarn build for type checking and production output, yarn format for formatting.

## Configuration

Edit src/data/config.ts for your verified phone, email, Facebook and Google profile. Edit src/data/packages.ts for verified prices and services. The reference design uses example prices and reviews; these have not been treated as real business facts.

The public home page reproduces the supplied screenshot layout. Images in public/images are low-resolution crops of the supplied references (replace with original full-resolution assets before publishing). The typeface is an approximation loaded from Google Fonts with fallbacks.

Routes: /, /services, /packages, /gallery, /reviews, /contact, /admin. Home navigation uses React Router links with section hashes. Configure host SPA fallback.

Gallery uploads are local to the current browser, with no authentication. Google review UI is ready but live reviews require future integration. Quote form prepares a message, opens an email draft if configured, or lets customers copy the request and open Instagram; it does not automatically transmit submissions. Do not publish the admin route as a secure dashboard.

## Component organization

Shared components (previously atoms and molecules) live in `src/components/general`, and page sections in `src/components/organisms`. Each component, page, template and application entry has a named folder containing its TSX and colocated CSS. `src/main/Main.css` contains shared typography, tokens, reset and layout utilities. Styles are ordinary CSS, not CSS Modules.
