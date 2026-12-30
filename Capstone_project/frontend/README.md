# EduLearn LMS — Phase 1

Responsive Next.js starter and design foundation for EduLearn LMS.

## Included in Phase 1
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Indigo design tokens (`#4F46E5`)
- Shared brand and public navigation
- Responsive public landing page
- Course catalog visual scaffold
- Login and registration visual scaffolds
- Reusable role dashboard shell
- Student dashboard visual scaffold
- Supabase and Recharts dependencies ready for later phases

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Notes
Authentication forms and catalog interactions are visual scaffolds in Phase 1. Connect Supabase authentication, database queries, authorization, and real course data in Phase 2 and later. Do not put a Supabase service-role key in browser-visible environment variables.

## Suggested next steps
1. Review public pages and responsive layouts.
2. Replace illustrative course data and metrics with approved content.
3. Connect Supabase in Phase 2.
4. Add shadcn/ui primitives as required by each feature.
