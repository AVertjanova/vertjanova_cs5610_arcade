# Puzzle Place: SvelteKit frontend

The frontend for my Project 4 arcade: a SvelteKit app where players log in, create or join a room, and play **Diamant (Incan Gold)** live over WebSockets.

The frontend never touches the database. SvelteKit's server calls the API over HTTP, and the browser connects to the API directly over WebSocket for live updates, using a short-lived ticket obtained through `/ticket`.

## Run it locally

1. Install dependencies: `npm install`
2. Create a `.env` file in the project root (same folder as `package.json`). It is gitignored.

   ```
   API_URL=http://localhost:3000
   PUBLIC_SOCKET_URL=ws://localhost:3000/ws
   CLIENT_ID=<GitHub OAuth app client ID, development app>
   CLIENT_SECRET=<GitHub OAuth app client secret, development app>
   ```

3. Start the API from its own repo first (see its README).
4. Start the frontend: `npm run dev`, then open http://localhost:5173

`CLIENT_ID` and `CLIENT_SECRET` are declared in `src/env.js` (SvelteKit 3 explicit environment variables). The build and the dev server will not start if they are missing. After changing `src/env.js`, restart the dev server.

## Deployment (Render)

The app uses `@sveltejs/adapter-node` and runs as a Render Web Service.

- Build command: `npm install && npm run build`
- Start command: `node build`
- Environment variables: `API_URL`, `PUBLIC_SOCKET_URL` (use `wss://`), `ORIGIN` (the site's public URL), and `CLIENT_ID` / `CLIENT_SECRET` from the **production** GitHub OAuth app.

No secrets are committed. Render's free tier sleeps after inactivity, so the first request after a pause can take about a minute.

## Technical challenge: OAuth (Login with GitHub)

Password signup and login still work. "Login with GitHub" is added on top, with no hosted auth product.

### How the flow works

1. The user clicks **Login with GitHub**, which goes to `/auth/github`.
2. The server creates a random `state` value, stores it in a short-lived cookie (`httpOnly`, `secure`, `sameSite: lax`, 10 minutes), and redirects to GitHub with scope `user:email`.
3. GitHub sends the user back to `/auth/github/callback` with a one-time `code` and the `state`.
4. **State check:** the callback rejects the request (400) if `state` or `code` is missing, or if `state` does not match the cookie. The cookie is deleted after one use. This stops another site from starting a login on the user's behalf.
5. **Code exchange on the server:** the SvelteKit server (never the browser) sends the `code` and the client secret to GitHub and receives an access token. The secret and the token are never exposed to the browser.
6. The server passes the access token to the API (`POST /api/user/github-login`). The API asks GitHub for the user's emails with that token and picks the **primary, verified** email. Because the API checks the token with GitHub itself, nobody can fake a login by calling that route with a made-up username.
7. The API finds or creates the user, creates a session, and returns a `sessionId`. The callback sets the same `sessionId` cookie that password login sets and redirects to `/`.

After step 7, a GitHub user is identical to a password user: they get socket tickets from `/ticket` and play exactly like everyone else. The access token is used once to read the email and is not stored.

### Same email as a password account

The email is used as the username. If someone logs in with GitHub and a password account already has that email as its username, **GitHub login signs them into that existing account** and no duplicate is created. GitHub only reports an email as `verified` after the owner has confirmed it, so we treat a verified GitHub email as proof of ownership. If no account exists, one is created with no password.

Known limitations of this choice:

- Password signup does not verify email ownership. Someone could register a password account using another person's email, and that person's later GitHub login would land in it. A fuller solution would require email verification on password signup.
- A GitHub-only account has no password. Password login rejects it with the normal "invalid username or password" message.
- The username is the email address, so other players can see it in the game. A separate display name would fix this.

### Development and production apps

There are two separate GitHub OAuth apps, each with its own client ID and secret and its own callback URL:

| App         | Callback URL                                             |
| ----------- | -------------------------------------------------------- |
| Development | `http://localhost:5173/auth/github/callback`             |
| Production  | `https://<production frontend URL>/auth/github/callback` |

Each environment reads its own credentials from environment variables, so a leaked development secret cannot be used against the live site.

## Project layout

- `src/routes/auth/github`: starts the GitHub login (state, redirect)
- `src/routes/auth/github/callback`: state check, code exchange, session
- `src/routes/users/login`: password login
- `src/routes/ticket`: asks the API for a socket ticket
- `src/routes/diamant`: the game pages
- `src/hooks.server.js`: attaches the session cookie to calls to the API
- `src/lib/server/api.js`: API and socket URLs
- `src/env.js`: declared environment variables
