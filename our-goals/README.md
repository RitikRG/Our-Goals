# Our Goals — PWA

A shared daily goals tracker for you and your partner. Built as a Progressive Web App (PWA) with Supabase and deployable to Netlify.

## Features

- 📱 Installable as a PWA (Add to Home Screen)
- 🔄 Real-time sync between partners via Supabase
- 🔒 Credentials never exposed in source code
- 📶 Offline-aware with a service worker
- 🌐 Deployed via Netlify with serverless functions

---

## Setup

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run this SQL to create the required tables:

```sql
create table users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  color text not null,
  partner_id uuid references users(id),
  created_at timestamptz default now()
);

create table goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  text text not null,
  done boolean default false,
  date date not null,
  created_at timestamptz default now()
);

-- Enable realtime
alter publication supabase_realtime add table goals;
```

3. Note your **Project URL** and **anon public key** from Settings → API.

### 2. Netlify

1. Push this project to a GitHub repo
2. Connect the repo to Netlify
3. In **Site Settings → Environment Variables**, add:
   - `SUPABASE_URL` → your Supabase project URL
   - `SUPABASE_ANON_KEY` → your Supabase anon key
4. Deploy!

### 3. Icons (optional)

Replace `icons/icon-192.png` and `icons/icon-512.png` with your own artwork.  
If you have Node + `canvas` installed locally, you can regenerate placeholders:

```bash
npm install canvas
node generate-icons.js
```

---

## Local Development

For local dev, create a `.env` file (never commit this):

```
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your_anon_key
```

Then use the [Netlify CLI](https://docs.netlify.com/cli/get-started/):

```bash
npm install -g netlify-cli
netlify dev
```

This runs your serverless function locally so the config endpoint works.

---

## Project Structure

```
├── index.html                  # Main PWA app
├── manifest.json               # PWA manifest
├── sw.js                       # Service worker
├── netlify.toml                # Netlify config + headers
├── netlify/
│   └── functions/
│       └── config.js           # Serverless function (serves env vars safely)
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
├── .env.example                # Template — copy to .env, never commit .env
├── .gitignore
└── README.md
```
