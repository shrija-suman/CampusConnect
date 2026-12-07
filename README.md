# CampusConnect
Vite + React + TypeScript frontend, Express backend.

## Run
```
npm run setup      # installs frontend + backend dependencies
npm run server     # terminal 1 -> API on http://localhost:5000
npm run dev        # terminal 2 -> site on http://localhost:5173 (proxies /api to the backend)
```

## Structure
```
backend/
├── server.js          Express API (auth, clubs, events, outhouse, registrations)
├── package.json
└── data/
    ├── clubs.js, events.js, outreach.js, registrations.js   <- seed data, edit here
    └── store.json     created automatically (users + registrations), git-ignored
src/
├── App.tsx            app shell; loads data from the API
├── main.tsx, index.css, types.ts
├── components/        Navbar, EventCard (+RegButton), ClubCard, ClubModal, ThemePicker
├── pages/             Auth, Events, Clubs, Outreach (the "Outhouse" tab)
├── hooks/             useAuth, useTheme, useToast
├── entities/          themes.json  <- add a theme here
└── lib/               api.ts, format.ts, icons.tsx, config.ts (Google Form URL)
```

## API
| Method | Route | Auth | Notes |
|---|---|---|---|
| POST | /api/auth/signup | – | hashed password, returns token + user |
| POST | /api/auth/login | – | |
| GET | /api/auth/me | ✓ | |
| GET | /api/clubs, /api/events, /api/outhouse | – | |
| GET | /api/registrations | ✓ | my registrations |
| POST | /api/registrations | ✓ | `{ eventId }`; blocks duplicates and full events |

Set `SECRET` (env var) before deploying; the default is for development only.
