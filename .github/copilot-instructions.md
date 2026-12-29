# Copilot instructions

Project context Copilot should apply to every session in this repository.

## Stack

- Framework: Astro (static output).
- Language: TypeScript.
- Styling: plain CSS in the base layout.

## Conventions

- Keep components small and focused.
- Prefer semantic HTML and accessible markup.
- Do not close, or add closing keywords for, the exercise walkthrough issue (issue #1) in any pull request. The exercise's GitHub Actions workflows manage that issue. When you open a pull request for app work, link only the specific app work-item issue you are implementing.

## Persistence and hydration rules

- Persist bookmarks in the browser using `localStorage`. There is no server or database.
- Run browser-only code (anything that reads or writes `localStorage`) only inside components hydrated with a `client:load` boundary, so server-side rendering and the static build never touch `localStorage`.
  - `client:load` components still render once at build time, so never access `localStorage` at module scope or during render. Read and write it only in browser-only paths: mount hooks (for example `useEffect`) and event handlers.
  - An Astro component's plain `<script>` block already runs only in the browser, so it can use `localStorage` directly.
