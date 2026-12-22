This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment: Cloudflare Pages

Sitet er en statisk eksport (`output: "export"`) og bygges af Cloudflare Pages fra GitHub:

- Push til `main` → produktion. Øvrige branches og pull requests → preview-adresse.
- Build command: `npm run build`. Output: `out`. Node-version: se `.nvmrc`.
- Lokal test af den færdige udgave: `npm run build && npm start`.

| Hvad | Hvor |
| --- | --- |
| Redirects | `lib/redirects.ts` (skrives til `public/_redirects` ved build) |
| HTTP-headers | `public/_headers` |
| Billedstørrelser | `scripts/gen-billeder.ts` + `lib/billed-loader.ts` |

Valgfrie variabler (sættes i Pages under Settings → Variables, og kræver nyt build):
`NEXT_PUBLIC_WEB3FORMS_KEY` (kontaktformularens offentlige nøgle) og `INDEXNOW_KEY`.

Hovedadressen er `https://www.mtvagt.dk` (`lib/site.ts`).
