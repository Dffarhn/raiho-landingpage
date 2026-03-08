This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

This project is ready to deploy on [Vercel](https://vercel.com).

### Option 1: Deploy via Git (recommended)

1. Push this project to a Git repository (GitHub, GitLab, or Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your repository. Vercel will detect Next.js automatically.
4. Set **Root Directory** to `raiho-landingpage` if this repo contains multiple projects.
5. Click **Deploy**. Every push to your main branch will trigger a new deployment.

### Option 2: Deploy with Vercel CLI

1. Install the CLI: `npm i -g vercel`
2. From the project root, run:
   ```bash
   cd raiho-landingpage
   vercel
   ```
3. Follow the prompts (link to existing project or create new one).
4. To deploy to production: `vercel --prod`

### Environment variables

If you add `.env` or `.env.local` for API keys or config, add the same variables in your Vercel project: **Project → Settings → Environment Variables**.

### Build settings (auto-detected)

- **Framework preset:** Next.js
- **Build command:** `npm run build`
- **Output:** handled by Next.js (no custom output dir needed)
