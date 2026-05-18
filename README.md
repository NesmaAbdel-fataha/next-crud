# Users App

A JavaScript-only Next.js App Router CRUD project with Bootstrap styling and Google authentication using NextAuth/Auth.js.

The Auth.js config lives in `src/auth.js` because this project maps `@/` imports to the `src` directory.

## Local Setup

Install dependencies:

```bash
npm install
```

Create `.env.local` by copying `.env.local.example`:

```bash
AUTH_SECRET="replace-with-a-random-secret"
AUTH_URL="http://localhost:3000"
AUTH_TRUST_HOST="true"
AUTH_GOOGLE_ID="replace-with-google-client-id"
AUTH_GOOGLE_SECRET="replace-with-google-client-secret"
```

Generate a strong `AUTH_SECRET`:

```bash
npx auth secret
```

Run the app:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Google OAuth Setup

In Google Cloud Console:

1. Create or choose a project.
2. Configure the OAuth consent screen.
3. Create OAuth Client ID credentials.
4. Choose `Web application`.
5. Add this local callback URL:

```txt
http://localhost:3000/api/auth/callback/google
```

6. Copy the Client ID into `AUTH_GOOGLE_ID`.
7. Copy the Client Secret into `AUTH_GOOGLE_SECRET`.

For production on Vercel, add another callback URL after deployment:

```txt
https://your-vercel-domain.vercel.app/api/auth/callback/google
```

## API Routes

```txt
GET    /api/users
POST   /api/users
GET    /api/users/[id]
PUT    /api/users/[id]
DELETE /api/users/[id]
GET    /api/auth/[...nextauth]
POST   /api/auth/[...nextauth]
```

## Deploy To Vercel

1. Push the project to GitHub.
2. Go to Vercel.
3. Import the GitHub repository.
4. Add these Environment Variables in Vercel Project Settings:

```txt
AUTH_SECRET
AUTH_URL
AUTH_TRUST_HOST
AUTH_GOOGLE_ID
AUTH_GOOGLE_SECRET
```

5. Deploy.
6. Copy your Vercel production URL.
7. Add the production Google callback URL in Google Cloud Console:

```txt
https://your-vercel-domain.vercel.app/api/auth/callback/google
```

8. Redeploy if needed.
