# EduAccessNPO 🎓

South Africa's digital gateway to education, skills, and opportunity. A free platform connecting youth to bursaries, online courses, and AI-powered career guidance.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL via Supabase |
| Auth | Supabase Auth |
| ORM | Prisma |
| AI | Claude (Anthropic SDK) |
| State | Zustand |
| Deployment | Vercel |

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/safepass616-stack/EduAccess.git
cd EduAccess
npm install
```

### 2. Environment setup

```bash
cp .env.example .env.local
```

Fill in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` — from your Supabase project settings
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from Supabase API keys
- `DATABASE_URL` — Supabase PostgreSQL connection string
- `ANTHROPIC_API_KEY` — from console.anthropic.com

### 3. Database setup

```bash
npx prisma generate
npx prisma db push
```

### 4. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (public)/        # Landing pages (funding, learn, about...)
│   ├── (auth)/          # Login, register, onboarding
│   ├── (dashboard)/     # Student dashboard
│   ├── (mentor)/        # Mentor dashboard
│   ├── (admin)/         # Admin panel
│   └── api/             # API routes
├── components/
│   ├── home/            # Landing page sections
│   ├── layout/          # Navbar, Footer, Sidebar
│   ├── bursaries/       # Bursary components
│   ├── courses/         # Course components
│   ├── dashboard/       # Dashboard widgets
│   ├── gamification/    # XP, badges, leaderboard
│   └── ai/              # AI assistant components
├── lib/                 # Supabase, Prisma, Claude, utils
├── hooks/               # Custom React hooks
├── stores/              # Zustand stores
└── types/               # TypeScript types
```

## Key Features

- 🎓 **Bursary Hub** — 500+ bursaries searchable by field, institution, province
- 📚 **Digital Learning** — Free courses with Luma Learn integration, progress tracking
- 🤖 **AI Career Assistant** — Powered by Claude for personalised guidance
- 🏆 **Gamification** — XP system, badges, leaderboard, streak tracking
- 📊 **Dashboard** — Personalised deadlines, recommendations, progress
- 👥 **Mentorship** — Connect learners with SA professionals

## Deployment

This project is configured for Vercel deployment. Connect your GitHub repo to Vercel and add environment variables in the Vercel dashboard.

```bash
# Build test
npm run build
```

## Environment Variables (Vercel)

Add these in Vercel project settings → Environment Variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`  
- `DATABASE_URL`
- `ANTHROPIC_API_KEY`
- `NEXT_PUBLIC_APP_URL` (your Vercel domain)

## Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/bursary-search`)
3. Commit changes (`git commit -m 'feat: add bursary search filters'`)
4. Push & open a PR

---

Built with ❤️ for South African youth — empowering every learner to access education and opportunity.
