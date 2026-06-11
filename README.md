# ClipsAI Auth Demo

Vue 3 + TypeScript + Vite implementation of a dark authentication flow inspired by the referenced site.

The app is split into route views, layout components, reusable auth controls, composables, typed constants, shared TypeScript types, and validation utilities. It uses Ant Design Vue for form primitives and Tailwind CSS for layout/responsive styling.

## Run

```sh
npm install
npm run dev
```

## Validate

```sh
npm run type-check
npm run build
```

Open the local URL printed by Vite. The app supports:

- `/user/login`
- `/user/register`
- `/user/forget`

The forms are front-end only. Replace the typed demo submit handlers in `src/features/auth/views` with your real API calls when your backend is ready.
