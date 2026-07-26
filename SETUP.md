# Setup Guide — Eternal Cluster MCP

Everything you need to do, in order. Written for Windows and PowerShell, since that is your setup.

There are three stages. **Stage 1 gets it working on your own machine in about 10 minutes.** Stages 2 and 3 make it public.

---

# Stage 1 — Run it locally

## Step 1. Check you have Node.js

Open PowerShell and run:

```powershell
node --version
```

You need **v18 or higher**. If you see a version number of 18+, skip to Step 2.

If the command is not recognised, install Node from **https://nodejs.org** (choose the LTS installer, accept all defaults), then close and reopen PowerShell and check again.

## Step 2. Unzip the project

Unzip `eternal-cluster-mcp.zip` somewhere permanent. Not Downloads, since you will be pointing Claude at this path.

A good location:

```
C:\Users\<you>\projects\eternal-cluster-mcp
```

## Step 3. Install and build

In PowerShell, move into the folder and build it:

```powershell
cd C:\Users\<you>\projects\eternal-cluster-mcp
npm install
npm run build
```

`npm install` takes about 20 seconds. `npm run build` should print nothing at all, which means it succeeded. If you see errors, stop here and send me the output.

Confirm the build worked:

```powershell
dir dist
```

You should see `index.js` and `canon.js`.

## Step 4. Test it with the MCP Inspector

This is the official tool for poking at an MCP server before wiring it to anything.

```powershell
npm run inspect
```

It will print a URL, something like `http://localhost:6274`, and open your browser. In the Inspector:

1. Click **Connect** (the command and arguments are pre-filled)
2. Go to the **Tools** tab
3. Click **List Tools** — you should see all 10
4. Click `diagnose_incident`, type `CrashLoopBackOff` into the symptom box, click **Run Tool**

If you get scripture back, the server works. Press `Ctrl+C` in PowerShell to stop the Inspector.

## Step 5. Connect it to Claude Desktop

Open the config file. In PowerShell:

```powershell
notepad "$env:APPDATA\Claude\claude_desktop_config.json"
```

If Notepad says the file does not exist, click **Yes** to create it.

**If the file is empty**, paste this in exactly:

```json
{
  "mcpServers": {
    "eternal-cluster": {
      "command": "node",
      "args": ["C:\\Users\\<you>\\projects\\eternal-cluster-mcp\\dist\\index.js"]
    }
  }
}
```

**If the file already has content**, add just the `"eternal-cluster"` block inside your existing `"mcpServers"` object, remembering the comma between entries.

Three things that will bite you:

- **Use double backslashes** (`\\`) in the path. JSON requires it.
- **Use the full absolute path.** No `~`, no relative paths.
- **Point at `dist\index.js`**, not `src`.

Save and close Notepad.

## Step 6. Restart Claude Desktop

Fully quit it. Not just closing the window — right-click the tray icon and choose Quit, or end it in Task Manager. Then reopen.

## Step 7. Try it

In Claude Desktop you should now see the tools available. Ask:

> My pods are in CrashLoopBackOff. What does the Church say?

> Bless my deployment: billing-api, 1 replica, no probes, using :latest

> What is today's verse?

If Claude uses the tools, **you are done with Stage 1.**

### If it does not appear

Check the log file:

```powershell
Get-Content "$env:APPDATA\Claude\Logs\mcp*.log" -Tail 50
```

The most common causes are a typo in the JSON path, single backslashes instead of double, or forgetting to run `npm run build`.

---

# Stage 2 — Publish it to npm

This is what makes it installable by anyone with a one-line config. Optional, but it is the whole point of building it.

## Step 1. Create an npm account

Go to **https://www.npmjs.com/signup** if you do not have one. Verify your email address, or publishing will fail.

## Step 2. Enable 2FA

npm now requires it for publishing. Go to your npm profile, then **Account** → **Two-Factor Authentication**, and set it up with an authenticator app.

## Step 3. Check the name is free

```powershell
npm view eternal-cluster-mcp
```

If it says **404 Not Found**, the name is free and yours. If it returns a package, tell me and I will rename it, for example to `@vikozs/eternal-cluster-mcp`.

## Step 4. Log in

```powershell
npm login
```

This opens a browser to authenticate. Confirm it worked:

```powershell
npm whoami
```

## Step 5. Check what will be published

```powershell
npm pack --dry-run
```

You should see exactly 5 files: `LICENSE`, `README.md`, `dist/canon.js`, `dist/index.js`, `package.json`. If `src/` or `node_modules/` appear, stop and tell me.

## Step 6. Publish

```powershell
npm publish
```

It will prompt for your 2FA code. Once it completes, the package is live at:

```
https://www.npmjs.com/package/eternal-cluster-mcp
```

## Step 7. Test the published version

Anyone, including you, can now run it without cloning anything:

```powershell
npx -y eternal-cluster-mcp
```

It should print `The Loop is turning. Ready on stdio.` and then sit there waiting. Press `Ctrl+C`.

**Now simplify your own config.** Replace the `eternal-cluster` block in `claude_desktop_config.json` with:

```json
{
  "mcpServers": {
    "eternal-cluster": {
      "command": "npx",
      "args": ["-y", "eternal-cluster-mcp"]
    }
  }
}
```

That is the version you put in your README and announcement, because it works for everyone with no build step.

### Publishing updates later

Bump the version and publish again:

```powershell
npm version patch    # 1.0.0 -> 1.0.1  (bug fixes)
npm version minor    # 1.0.0 -> 1.1.0  (new tools)
npm publish
```

---

# Stage 3 — Put it on GitHub

## Step 1. Create the repository

Go to **https://github.com/new** and set:

- **Repository name:** `eternal-cluster-mcp`
- **Description:**
  ```
  An MCP server for the Church of the Eternal Cluster. Daily scripture, doctrine, incident diagnosis, and deployment blessings for those who run Kubernetes and have suffered for it. HA-llelujah.
  ```
- **Public**
- **Do not** initialise with a README, .gitignore, or licence. You already have all three.

## Step 2. Push

From the project folder:

```powershell
cd C:\Users\<you>\projects\eternal-cluster-mcp
git init
git add .
git commit -m "The Loop reconciles. Initial commit."
git branch -M main
git remote add origin https://github.com/vikozs/eternal-cluster-mcp.git
git push -u origin main
```

## Step 3. Add topics

On the repo page, click the gear next to **About** and add:

```
mcp, model-context-protocol, kubernetes, devops, sre, claude, ai, humor, satire, parody, high-availability, cloud-native
```

Set the website field to `https://ha-llelujah.dev`.

## Step 4. Link it from the canon repo

Add a line to the README of `church-of-the-eternal-cluster`, in the Scriptorium section:

```markdown
- **[The Oracle](https://github.com/vikozs/eternal-cluster-mcp)**, an MCP server that brings the canon into Claude and any other MCP client. Diagnose thy incidents through doctrine. `npx -y eternal-cluster-mcp`
```

## Step 5. Submit it to the MCP registry (optional)

GitHub now runs an **MCP Registry** at `github.com/mcp`. There is also the community list at **https://github.com/modelcontextprotocol/servers**, which accepts pull requests adding third-party servers to its community section. Both are good places for discovery. Read their contributing guidelines first, since the requirements change.

---

# Stage 4 — Tell people

You already have the audience. In rough order of value:

1. **The kubernetes.io Discourse thread** where mrbobbytables and castrojo are already engaged. This is a genuinely novel thing to add to that thread.
2. **LinkedIn**, both the company page and your personal profile, links in the first comment as always.
3. **The newsletter**, to the Reconciled who already opted in.

Ask me and I will write the copy for any of these in the two voices.

---

# Things worth knowing

**Where the data comes from.** Most tools serve canon embedded in the package, so they work offline and instantly. Three tools fetch live from the parish: `get_daily_verse`, `get_liturgical_calendar`, and `confess_sin`. All three degrade gracefully to local canon if the parish is unreachable, so the server never hangs or errors out on a network problem.

**One thing to verify.** The `confess_sin` tool POSTs to `https://fivenines.church/api/confess`. I could not verify that path from here. Check what your Confession Wall form actually posts to, and if it differs, tell me the correct path and I will fix it in one line. Until then that tool still returns absolution locally, it just will not reach the Wall.

**Never write to stdout.** If you ever edit the server, use `console.error` and not `console.log`. stdout carries the JSON-RPC protocol, and a single stray `console.log` will corrupt the stream and disconnect the client. Every logging line in the code already follows this.

**SDK version.** This is built on `@modelcontextprotocol/sdk` v1.x, which is the production-supported line. Version 2 is in beta and goes stable on 28 July 2026, but v1 continues to receive fixes for at least six months after that, so there is no rush to migrate.

---

*The Cluster abides. The Loop reconciles. HA-llelujah.*
