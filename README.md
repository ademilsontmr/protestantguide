# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/b6a1f5aa-391f-4e76-b973-d57710d35f5c

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/b6a1f5aa-391f-4e76-b973-d57710d35f5c) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Protestant Guide — runtime architecture

The public site is **English-only** and **does not use Supabase or a server database**.

- **Quiz → checkout → results** runs entirely in the browser via `localStorage` (`src/lib/quizStorage.ts`).
- **Paid unlock** uses a **Stripe Payment Link** (`VITE_STRIPE_PAYMENT_LINK_URL` in `.env`; see `.env.example`). After payment, Stripe redirects to `/payment-success`, which marks the session as paid and sends the user to `/quiz-results`.
- **Donations** use configurable Stripe and PayPal links (`src/lib/donateConfig.ts`).

**Articles:** editorial content lives in `src/data/articles/*.ts` and is collected in `src/data/protestantArticles.ts` (build-time only). `npm run catalog` (run automatically by `predev` and `prebuild`) emits a light metadata catalog to `src/data/generated/` for the browser and one JSON file per article to `public/article-data/`. Prerendered article pages embed their JSON inline, so the browser never downloads every article body.

There is no `supabase/` folder in this repo; legacy edge functions and migrations were removed. Contact: `smartxdigitalx@gmail.com` (`SITE_EMAIL` in `src/lib/site.ts`).

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/b6a1f5aa-391f-4e76-b973-d57710d35f5c) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
