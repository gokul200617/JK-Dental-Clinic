# MY DENTIST — Static website (React + Vite)

## Run locally
```
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs ./dist
npm run preview    # serve the production build
```

## Deploy to Cloudflare Pages (free)
**Git:** push to GitHub/GitLab → Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
- Framework preset: Vite (or None)
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: 18 or newer (set `NODE_VERSION=20` if needed)

**Direct upload:** `npm run build`, then `npx wrangler pages deploy dist --project-name my-dentist`.

After you have the final domain, update it in `index.html` (canonical, og:url), `public/robots.txt` and `public/sitemap.xml`.

## Where to edit content (`src/data/`)
| File | Purpose |
|---|---|
| `brand.js` | Brand name and logo (`logo.src`) |
| `clinic.js` | Address, hours, phone, WhatsApp, Maps URL, internal Practo figures (not displayed) |
| `doctors.js` | Doctor profiles, education, awards, photo paths |
| `treatments.js` | Treatment categories and items |
| `images.js` | Every image path and its aspect ratio |

## Logo
Put the file in `public/assets/logo/` (e.g. `logo.svg`), then set `logo.src: '/assets/logo/logo.svg'` in `src/data/brand.js`.

## Photographs
Drop a file at the exact path below; the placeholder is replaced automatically (no code change).

| Path (under `public/assets/`) | Used for | Ratio |
|---|---|---|
| `clinic/hero.jpg` | Hero | 4:5 |
| `clinic/about.jpg` | About | 4:5 |
| `clinic/reception.jpg` | Gallery | wide cell |
| `clinic/interior.jpg` | Gallery | tall cell |
| `clinic/treatment-room.jpg` | Gallery | |
| `equipment/equipment.jpg` | Gallery | |
| `gallery/clinic-01.jpg`, `clinic-02.jpg` | Gallery extras | |
| `doctors/dr-mamatha.jpg`, `dr-anitha.jpg` | Doctor portraits | 4:5 |
| `treatments/orthodontics.jpg`, `cosmetic-dentistry.jpg`, `implants.jpg`, `general-dentistry.jpg`, `specialised-care.jpg` | Treatment categories | 3:2 |

## Needs client confirmation
- Final brand name (Practo lists "JK Dental & Orthodontic Clinic") and logo
- Address accuracy
- Sunday hours (not shown until confirmed)
- Phone, WhatsApp number, Google Maps URL (contact buttons show "Available soon" until set)
- Doctors' years of experience (Practo figures conflict; none shown)
- Remaining 9 of 22 Practo-listed service names
- Permission to use Practo rating (5.0) / 52 patient stories (stored in `clinic.internal`, not displayed)
- Production domain (canonical, sitemap, robots)
