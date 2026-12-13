# portfolio

Personal site built with Next.js and Tailwind, statically exported to GitHub Pages.
All entries live in [`data/portfolio.json`](./data/portfolio.json).

## Local dev & admin panel

1. Set your password in `.env` (copy from `.env.example` if needed):
   ```env
   ADMIN_PASSWORD=your-password-here
   ```
2. Start the local server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000/admin` and log in with `ADMIN_PASSWORD`.

Adding, editing, reordering, or deleting items writes straight to `data/portfolio.json`.
Click **push to github** inside `/admin` (or push `main` normally) to deploy via GitHub Actions.
