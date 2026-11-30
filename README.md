# Culture Lingo

Culture Lingo is an interactive learning app for exploring languages and culture across six Indian regions: Tamil Nadu, Kerala, Karnataka, Maharashtra, Punjab, and Bengal. Learners choose a region and difficulty, then study flashcards or answer multiple-choice questions. The interface also includes local practice notes and a hint for the current phrase.

## Stack

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, and Supabase.

## Run locally

1. Install Node.js and npm.
2. Run `npm install` in the repository root.
3. Run `npm run dev` and open the local URL printed by Vite.

Run `npm run build` for a production build and `npm run lint` for lint checks. Question content is in `src/data/`; the learning interface is in `src/pages/Index.tsx`.

## Notes

Quiz scores count each question once during a learning session. External region images require connectivity; practice notes work offline. The original project was generated with Lovable; the source can also be edited locally.
