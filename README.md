# WorkerNearMe AI

An AI-guided local worker discovery app. Find nearby workers or join as one — powered by ASI:ONE.

Built for **Hack-A-Agent 2025**.

---

## Problem

Local worker discovery is broken on both sides:

- **Employers** don't know how to describe work clearly, what skills to ask for, or what safety checks matter.
- **Workers** don't have digital profiles that help them get discovered.

## Solution

WorkerNearMe AI is a two-sided AI guide:

- **Find Workers (/find):** Describe a job in natural language. ASI:ONE analyzes it, matches with nearby workers from a demo dataset, and generates safety checks and a WhatsApp-ready message.
- **Join as Worker (/join):** Describe your skills in plain language. ASI:ONE converts it into a structured profile with categories, skills, service area, tips, and a verification checklist.

## Features

- Natural language job analysis powered by ASI:ONE
- Structured worker profile creation from plain text
- Mock nearby worker matching (12 sample workers in Kerala locations)
- Category-specific safety and payment checklists
- WhatsApp-ready contact messages
- Profile improvement tips and verification checklists
- Strong mock fallbacks — works even without ASI:ONE API key
- Clean, responsive UI with light design
- No authentication, no database, no maps

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **ASI:ONE API** (chat completions)

## ASI:ONE Integration

WorkerNearMe AI uses ASI:ONE through the chat completions API as the reasoning layer that guides both sides of local work discovery. For employers, it turns messy job requests into structured worker requirements, safety questions, and contact messages. For workers, it turns plain self-descriptions into clear service profiles.

- **Endpoint:** `https://api.asi1.ai/v1/chat/completions`
- **Model:** `asi1`
- **Authentication:** Bearer token via `ASI_ONE_API_KEY` environment variable
- **All API calls happen server-side** — the key is never exposed to the browser

## Setup

### Prerequisites

- Node.js 18+
- npm

### Environment Variables

```bash
cp .env.example .env.local
```

Add your ASI:ONE API key:

```
ASI_ONE_API_KEY=your_key_here
```

### Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Fallback / Mock Behavior

The app works **without** an ASI:ONE API key. If the key is missing, the request fails, or JSON parsing fails, a high-quality mock fallback generates realistic results based on keyword analysis of the input.

Mock worker dataset includes 12 sample workers across Kerala locations (Kuttiady, Vadakara, Kozhikode, Perambra, etc.) with categories like Electrician, Farm Worker, Plumber, Hotel Helper, and more.

## Pages

| Route | Purpose |
|---|---|
| `/` | Landing page with problem, solution, and CTA |
| `/find` | Describe a job and find nearby workers |
| `/join` | Describe your skills and create a worker profile |
| `/about` | Project background and ASI:ONE usage |

## Project Structure

```
app/
├── api/
│   ├── find/route.ts    # POST - analyze job request
│   └── join/route.ts    # POST - analyze worker profile
├── find/page.tsx         # Find Worker page
├── join/page.tsx         # Join as Worker page
├── about/page.tsx        # About page
├── page.tsx              # Landing page
├── layout.tsx            # Root layout
└── globals.css           # Global styles
components/
├── Navbar.tsx
├── Hero.tsx
├── SectionCard.tsx
├── FindWorkerForm.tsx
├── FindWorkerResult.tsx
├── JoinWorkerForm.tsx
└── JoinWorkerResult.tsx
lib/
├── agent.ts              # ASI:ONE integration + mock fallbacks
└── workers.ts            # Mock worker dataset + matching logic
types/
├── agent.ts              # FindWorkerResult, JoinWorkerResult
└── worker.ts             # Worker, WorkerMatch
```

## API Routes

### POST /api/find

```json
{ "input": "Need two people tomorrow to clean overgrown coconut land near Kuttiady" }
```

Returns `FindWorkerResult` with job analysis, matched workers, safety checks, and WhatsApp message.

### POST /api/join

```json
{ "input": "I do coconut climbing and farm cleaning near Vadakara" }
```

Returns `JoinWorkerResult` with profile preview, skills, categories, tips, and verification checklist.

## Demo Worker Dataset

The `lib/workers.ts` file contains 12 sample workers in Kerala locations. This is a static mock dataset for demo purposes only. In production, this would be replaced with real worker profiles stored in a database.

## Future Scope

- Verified worker profiles
- WhatsApp integration
- Malayalam and Manglish support
- Real location-based matching (GPS)
- Worker availability tracking
- Trust and safety scoring
- Admin verification dashboard
- Worker reviews and ratings
- Emergency job alerts

## License

Hackathon project — built for Hack-A-Agent 2025.
