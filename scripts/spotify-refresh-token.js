// Gets a new Spotify refresh token and writes it to ../.env.
// Usage: node scripts/spotify-refresh-token.js  (needs SPOTIFY_CLIENT_ID and
// SPOTIFY_CLIENT_SECRET in .env, and the redirect URI below registered in the
// Spotify Developer Dashboard).
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ENV_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", ".env");
const REDIRECT_URI = "http://127.0.0.1:3000/callback";
const SCOPES = "user-read-currently-playing user-read-recently-played user-top-read";

const readEnv = () =>
  existsSync(ENV_PATH)
    ? Object.fromEntries(
        readFileSync(ENV_PATH, "utf8")
          .split("\n")
          .map((line) => line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/))
          .filter(Boolean)
          .map(([, k, v]) => [k, v.replace(/^["']|["']$/g, "")])
      )
    : {};

const env = readEnv();
const clientId = env.SPOTIFY_CLIENT_ID;
const clientSecret = env.SPOTIFY_CLIENT_SECRET;
if (!clientId || !clientSecret) {
  console.error(`Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to ${ENV_PATH} first.`);
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const authorizeUrl =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    state,
    show_dialog: "true",
  });

const saveToken = (token) => {
  const text = existsSync(ENV_PATH) ? readFileSync(ENV_PATH, "utf8") : "";
  const line = `SPOTIFY_REFRESH_TOKEN=${token}`;
  const next = /^SPOTIFY_REFRESH_TOKEN=.*$/m.test(text)
    ? text.replace(/^SPOTIFY_REFRESH_TOKEN=.*$/m, line)
    : `${text.replace(/\n?$/, "\n")}${line}\n`;
  writeFileSync(ENV_PATH, next, { mode: 0o600 });
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== "/callback") {
    res.writeHead(404).end();
    return;
  }
  const finish = (status, message, exitCode) => {
    res.writeHead(status, { "Content-Type": "text/plain" }).end(message);
    console.log(message);
    server.close();
    process.exitCode = exitCode;
  };

  if (url.searchParams.get("state") !== state) return finish(400, "State mismatch; try again.", 1);
  if (url.searchParams.get("error")) return finish(400, `Spotify error: ${url.searchParams.get("error")}`, 1);

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code: url.searchParams.get("code") ?? "",
      redirect_uri: REDIRECT_URI,
    }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.refresh_token) {
    return finish(500, `Token exchange failed (${response.status}): ${data.error_description ?? data.error ?? "unknown"}`, 1);
  }
  saveToken(data.refresh_token);
  finish(200, `Saved a new SPOTIFY_REFRESH_TOKEN to ${ENV_PATH}. You can close this tab.`, 0);
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Opening Spotify authorization in your browser...");
  console.log(`If it doesn't open, visit:\n${authorizeUrl}`);
  execFile("open", [authorizeUrl]);
});
