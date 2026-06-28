# WorkerNearMe AI

## Short Description

WorkerNearMe AI is a NearMe-style local worker discovery app powered by an ASI:ONE reasoning agent. It helps people find nearby workers by describing their need in natural language, and it helps workers join by turning their self-description into a clear service profile.

## Long Description

WorkerNearMe AI solves a common real-world problem: finding reliable nearby workers for small urgent jobs. Many people do not know what type of worker they need, how to describe the work clearly, or what safety and payment questions to ask. At the same time, many local workers do not have a clean digital profile that helps people discover them.

WorkerNearMe AI helps both sides. For employers, describe a job in natural language — and the AI converts it into a structured hiring plan with job title, category, urgency, required skills, worker count, follow-up questions, safety checklist, and a ready-to-share WhatsApp message. It also matches the job against a sample dataset of nearby workers.

For workers, describe your skills in plain language — and the AI converts that into a clean profile with categories, skills, service area, availability, improvement tips, and a verification checklist.

Both flows use ASI:ONE as the reasoning layer that understands natural language and produces structured, actionable output. The app works seamlessly even without the ASI:ONE API key through intelligent mock fallbacks.

## Problem Statement

Local worker discovery is broken on both sides. Employers cannot clearly describe the work they need, what skills to ask for, how many workers are required, or what safety checks matter. Workers don't have digital profiles that help them get discovered. The informal hiring system works at scale but lacks structure, safety, and discoverability on both sides.

## Solution

WorkerNearMe AI is a two-sided AI guide that uses ASI:ONE to:
- Understand natural language job requests and convert them into structured hiring plans
- Match jobs with nearby workers from a curated dataset
- Generate safety and payment checklists specific to each job category
- Create ready-to-share WhatsApp contact messages
- Convert plain worker self-descriptions into structured profiles
- Provide profile improvement tips and verification checklists

## How ASI:ONE Is Used

WorkerNearMe AI uses ASI:ONE through the chat completions API as the reasoning layer that guides both sides of local work discovery. For employers, it turns messy job requests into structured worker requirements, safety questions, and contact messages. For workers, it turns plain self-descriptions into clear service profiles that are easier to discover and verify.

The integration is server-side only. The browser calls our own API routes (`/api/find` and `/api/join`), which securely call the ASI:ONE API. The API key is never exposed to the client. If the API is unavailable, intelligent mock fallbacks ensure the demo works seamlessly.

## Creativity Angle

Most hiring platforms are one-sided — they focus only on employers posting jobs. WorkerNearMe AI is intentionally two-sided from day one. It treats both employers and workers as users who need AI guidance. The "NearMe" concept applied to local workers is a fresh take that feels familiar (everyone knows NearMe for food) but applied to a underserved domain: local informal work.

The app also demonstrates a creative use of the ASI:ONE API — not as a simple chatbot, but as a structured reasoning engine that produces JSON output consumed by the UI. Both flows (find and join) are guided by ASI:ONE but feel like natural conversations.

## Real-World Impact

Millions of local jobs worldwide are filled through informal networks, WhatsApp groups, and word of mouth. A farmer with an overgrown coconut field, a homeowner with a wiring issue, or a hotel manager needing weekend staff all struggle to find the right workers. At the same time, skilled workers can't be discovered because they lack digital profiles.

WorkerNearMe AI brings structure, safety, and discoverability to this informal market. It reduces miscommunication, improves safety awareness, and gives workers a way to present their skills professionally.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **ASI:ONE API** (chat completions, model: asi1)

## Current Demo Limitations

- Worker data is a mock dataset with 12 sample workers in Kerala locations
- Location matching uses approximate distance, not real GPS
- WhatsApp message is generated text — no actual API integration
- No authentication or user accounts
- No database — all data is in-memory
- No real-time worker availability

## Future Scope

- Verified worker profiles with ratings and references
- WhatsApp integration for real messaging
- Malayalam and Manglish language support
- Real GPS-based location matching
- Worker availability tracking and booking
- Trust and safety scoring system
- Admin verification dashboard
- Worker reviews and ratings
- Emergency job alerts to nearby workers

## Demo Script (60-90 seconds)

"WorkerNearMe AI solves a common real-world problem: finding reliable nearby workers for small urgent jobs.

Many people do not know what type of worker they need, how to describe the work clearly, or what safety and payment questions to ask. At the same time, many local workers do not have a clean digital profile that helps people discover them.

WorkerNearMe AI helps both sides.

First, an employer describes the job in natural language. For example: 'Need two people tomorrow to clean overgrown coconut land near Kuttiady.'

The ASI:ONE-powered agent analyzes the request, identifies the job category, required skills, urgency, location, worker count, follow-up questions, and safety checklist. Then the app shows sample nearby worker matches and generates a ready-to-send WhatsApp contact message.

Second, a worker can join by describing their skills in plain language. The AI converts that into a clean worker profile with categories, skills, service area, availability, profile tips, and a verification checklist.

This turns local worker discovery from a confusing informal process into a guided, structured, AI-assisted flow.

In production, this can connect to verified worker onboarding, WhatsApp, real location-based matching, Malayalam and Manglish support, worker availability, and trust scoring."
