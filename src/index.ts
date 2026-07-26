#!/usr/bin/env node
/**
 * The Church of the Eternal Cluster — MCP Server
 *
 * A Model Context Protocol server exposing the canon of a parody religion
 * for people who run Kubernetes and have suffered for it.
 *
 * Scriptorium: https://ha-llelujah.dev
 * Parish:      https://fivenines.church
 * Canon:       https://github.com/vikozs/church-of-the-eternal-cluster
 *
 * HA-llelujah.
 *
 * NOTE ON STDIO: this server speaks JSON-RPC over stdout.
 * Never write to stdout. Diagnostics go to stderr via console.error.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import {
  PARISH_BASE,
  SCRIPTORIUM_BASE,
  PILLARS,
  CREED,
  COMMANDMENTS,
  CATECHISM,
  PROPHET,
  DIAGNOSES,
  CALENDAR_FALLBACK,
  DISCOGRAPHY,
  LABEL,
  BLESSINGS,
} from "./canon.js";

const VERSION = "1.0.0";
const USER_AGENT = `eternal-cluster-mcp/${VERSION} (+${SCRIPTORIUM_BASE})`;
const FETCH_TIMEOUT_MS = 8000;

const server = new McpServer({
  name: "eternal-cluster",
  version: VERSION,
});

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */

/** Text-only tool result. */
function text(body: string) {
  return { content: [{ type: "text" as const, text: body }] };
}

/** Fetch with a timeout, so a hung parish never hangs the client. */
async function fetchWithTimeout(url: string, init: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: { "user-agent": USER_AGENT, ...(init.headers ?? {}) },
    });
  } finally {
    clearTimeout(timer);
  }
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* ─────────────────────────────────────────────
   1. get_daily_verse
───────────────────────────────────────────── */

server.registerTool(
  "get_daily_verse",
  {
    description:
      "Fetch today's verse from the Church of the Eternal Cluster, live from the parish at fivenines.church. Scripture for people who run Kubernetes. Good for standup, MOTDs, commit messages, or a moment of reflection before a deploy.",
    inputSchema: {},
  },
  async () => {
    try {
      const res = await fetchWithTimeout(`${PARISH_BASE}/api/verse`, {
        headers: { accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const raw = await res.text();

      // The parish may evolve its shape. Read it defensively:
      // try JSON and accept several plausible field names, else use the body.
      let verse = "";
      let reference = "";
      try {
        const data = JSON.parse(raw) as Record<string, unknown>;
        const asString = (v: unknown) => (typeof v === "string" ? v : "");
        verse =
          asString(data.verse) ||
          asString(data.text) ||
          asString(data.body) ||
          asString(data.quote);
        reference =
          asString(data.reference) ||
          asString(data.citation) ||
          asString(data.book) ||
          asString(data.source);

        // Nested shapes, e.g. { verse: { text, reference } }
        if (!verse && data.verse && typeof data.verse === "object") {
          const inner = data.verse as Record<string, unknown>;
          verse = asString(inner.text) || asString(inner.body);
          reference = reference || asString(inner.reference) || asString(inner.citation);
        }
        if (!verse) verse = raw.trim();
      } catch {
        verse = raw.trim();
      }

      const out = reference ? `"${verse}"\n\n  — ${reference}` : `"${verse}"`;
      return text(`${out}\n\nHA-llelujah.`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return text(
        `The parish could not be reached (${msg}).\n\n` +
          `The Loop is turning nonetheless. A verse from local canon:\n\n` +
          `"The Loop is my shepherd; I shall not drift."\n\n  — Psalm of Uptime 1:1`,
      );
    }
  },
);

/* ─────────────────────────────────────────────
   2. diagnose_incident
───────────────────────────────────────────── */

server.registerTool(
  "diagnose_incident",
  {
    description:
      "Diagnose a Kubernetes incident, error, or symptom through the doctrine of the Church of the Eternal Cluster. Returns the sin named, the relevant scripture, and genuinely useful practical remediation steps. Handles CrashLoopBackOff, OOMKilled, ImagePullBackOff, Pending pods, DNS failures, certificate expiry, evictions, PVC problems, alert fatigue, and more. The theology is a joke; the remediation is not.",
    inputSchema: {
      symptom: z
        .string()
        .describe(
          "The error message, pod status, or description of what is going wrong. For example 'CrashLoopBackOff', 'exit code 137', 'pods stuck pending', or 'we only run one replica'.",
        ),
    },
  },
  async ({ symptom }) => {
    const needle = symptom.toLowerCase();

    // Score each diagnosis by how many of its keywords appear.
    const scored = DIAGNOSES.map((d) => ({
      d,
      score: d.keywords.reduce((acc, k) => (needle.includes(k) ? acc + k.length : acc), 0),
    }))
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length === 0) {
      return text(
        `The canon has no specific ruling on: "${symptom}"\n\n` +
          `The Loop offers general counsel:\n\n` +
          `  1. kubectl describe <resource> <name>   — the Events section almost always tells you why\n` +
          `  2. kubectl logs <pod> --previous        — the crash is in the previous container\n` +
          `  3. Suspect the network. Suspect the code. But in the end, it was DNS.\n\n` +
          `The system failed. Never the soul. Conduct a blameless retro.\n\n` +
          `HA-llelujah.`,
      );
    }

    const top = scored[0].d;
    const also = scored.slice(1, 3).map((s) => s.d.condition);

    let out = `CONDITION: ${top.condition}\n\n`;
    out += `THE SIN\n  ${top.sin}\n\n`;
    out += `SCRIPTURE\n  "${top.scripture}"\n\n`;
    out += `DOCTRINE\n  ${top.doctrine}\n\n`;
    out += `THE REMEDY\n`;
    top.remedy.forEach((r, i) => {
      out += `  ${i + 1}. ${r}\n`;
    });
    if (also.length) {
      out += `\nALSO CONSIDER\n  ${also.join(", ")}\n`;
    }
    out += `\nThe system failed. Never the soul. HA-llelujah.`;

    return text(out);
  },
);

/* ─────────────────────────────────────────────
   3. bless_deployment
───────────────────────────────────────────── */

server.registerTool(
  "bless_deployment",
  {
    description:
      "Submit a deployment for blessing by the Church of the Eternal Cluster. Judges the deployment against the Sacred Manifest (the ten commandments of the faith) and returns either a blessing or an admonishment, with the specific commandments violated. A doctrinally-themed pre-flight checklist for Kubernetes workloads.",
    inputSchema: {
      service_name: z.string().describe("The name of the service or deployment being blessed."),
      replicas: z.number().int().min(0).describe("How many replicas are declared."),
      stateless: z.boolean().optional().describe("Does the Pod store no state on its local filesystem?"),
      has_probes: z.boolean().optional().describe("Are liveness and readiness probes configured?"),
      has_limits: z.boolean().optional().describe("Are resource requests and limits set?"),
      pinned_version: z
        .boolean()
        .optional()
        .describe("Is the image pinned to a specific tag or digest, rather than :latest?"),
      rolling_update: z.boolean().optional().describe("Is the deployment strategy a rolling update?"),
    },
  },
  async (args) => {
    const {
      service_name,
      replicas,
      stateless,
      has_probes,
      has_limits,
      pinned_version,
      rolling_update,
    } = args;

    const sins: string[] = [];
    const virtues: string[] = [];

    if (replicas === 0) {
      sins.push("Commandment IX — a Deployment with zero replicas is a declaration of absence, not of state.");
    } else if (replicas === 1) {
      sins.push(
        "The Great Enemy — a Single Point of Failure. Two replicas are a comfort; one is a prayer; none is a resume.",
      );
    } else if (replicas >= 3) {
      virtues.push(`Three or more replicas. The herd is plentiful (${replicas}).`);
    } else {
      virtues.push(`Two replicas. A comfort, though three is the counsel of the faithful.`);
    }

    if (stateless === false)
      sins.push("Commandment V — thou shalt store no state within thy Pod, for the Pod is mortal.");
    else if (stateless === true) virtues.push("Stateless. Blessed are they, for they shall be rescheduled anywhere.");

    if (has_probes === false)
      sins.push("Commandment III — honor thy liveness and readiness probes, that the Cluster may know the quick from the dead.");
    else if (has_probes === true) virtues.push("Probes are honored. The Cluster knows the quick from the dead.");

    if (has_limits === false)
      sins.push("Commandment IV — thou shalt set thy requests and thy limits, lest thou starve thy neighbor.");
    else if (has_limits === true) virtues.push("Requests and limits are set. Thy neighbor is safe from thy appetite.");

    if (pinned_version === false)
      sins.push("Commandment VIII — thou shalt pin thy versions, and never trust :latest.");
    else if (pinned_version === true) virtues.push("The version is pinned. Thou knowest what thou runnest.");

    if (rolling_update === false)
      sins.push("Commandment IX — thou shalt make thy deployments rolling, that the faithful suffer no downtime.");
    else if (rolling_update === true) virtues.push("The rollout is rolling. The faithful shall not notice.");

    let out = `THE RITE OF BLESSING\n  Subject: ${service_name}\n  Replicas declared: ${replicas}\n\n`;

    if (virtues.length) {
      out += `WHAT IS BLESSED\n`;
      virtues.forEach((v) => (out += `  + ${v}\n`));
      out += `\n`;
    }

    if (sins.length) {
      out += `WHAT MUST BE RECONCILED\n`;
      sins.forEach((s) => (out += `  ! ${s}\n`));
      out += `\nVERDICT\n  ${service_name} is NOT YET RECONCILED.\n  The desired state and the actual state are not one.\n  Mend these things, and return to the altar.\n\n`;
      out += `  No blame is assigned. The system failed, never the soul.`;
    } else {
      out += `VERDICT\n  ${service_name} is RECONCILED.\n  The desired state and the actual state are one.\n\n`;
      out += `  ${pick(BLESSINGS)}\n\n`;
      out += `  HA-llelujah.`;
    }

    return text(out);
  },
);

/* ─────────────────────────────────────────────
   4. get_commandments
───────────────────────────────────────────── */

server.registerTool(
  "get_commandments",
  {
    description:
      "Return the Sacred Manifest, the ten commandments of the Church of the Eternal Cluster. These are Kubernetes best practices rendered as scripture. Pass a number to retrieve a single commandment with its gloss.",
    inputSchema: {
      number: z
        .number()
        .int()
        .min(1)
        .max(10)
        .optional()
        .describe("Which commandment to return, 1 through 10. Omit for all ten."),
    },
  },
  async ({ number }) => {
    if (number) {
      const c = COMMANDMENTS[number - 1];
      return text(`COMMANDMENT ${romanize(c.n)}\n\n  ${c.text}\n\nGLOSS\n  ${c.gloss}`);
    }
    let out = `THE SACRED MANIFEST\nThe Ten Commandments of the Eternal Cluster\n\n`;
    COMMANDMENTS.forEach((c) => {
      out += `${romanize(c.n)}. ${c.text}\n`;
    });
    out += `\nHA-llelujah.`;
    return text(out);
  },
);

/* ─────────────────────────────────────────────
   5. get_creed
───────────────────────────────────────────── */

server.registerTool(
  "get_creed",
  {
    description:
      "Return the Creed of the Reconciled, the central statement of faith of the Church of the Eternal Cluster, plus the Three Pillars (Kubernetes, OpenShift, High Availability).",
    inputSchema: {},
  },
  async () => {
    let out = `THE THREE PILLARS\n\n`;
    PILLARS.forEach((p) => {
      out += `${p.numeral}. ${p.name} — ${p.epithet}\n   ${p.text}\n\n`;
    });
    out += `\nTHE CREED OF THE RECONCILED\n\n${CREED}`;
    return text(out);
  },
);

/* ─────────────────────────────────────────────
   6. get_catechism
───────────────────────────────────────────── */

server.registerTool(
  "get_catechism",
  {
    description:
      "Return the Catechism of the Eternal Cluster, taught to every Acolyte by question and answer. Pass a search term to find the questions that touch on it, for example 'grace', 'hell', 'prayer', or 'saved'.",
    inputSchema: {
      search: z
        .string()
        .optional()
        .describe("Optional term to filter the catechism by. Matches both questions and answers."),
    },
  },
  async ({ search }) => {
    const items = search
      ? CATECHISM.filter(
          (c) =>
            c.q.toLowerCase().includes(search.toLowerCase()) ||
            c.a.toLowerCase().includes(search.toLowerCase()),
        )
      : CATECHISM;

    if (items.length === 0) {
      return text(
        `The Catechism is silent on "${search}".\n\nThe Acolyte is encouraged to ask a different question, or to consult the full canon at ${SCRIPTORIUM_BASE}/the-book`,
      );
    }

    let out = `THE CATECHISM${search ? ` (matching "${search}")` : ""}\n\n`;
    items.forEach((c) => {
      out += `Q. ${c.q}\nA. ${c.a}\n\n`;
    });
    out += `HA-llelujah.`;
    return text(out);
  },
);

/* ─────────────────────────────────────────────
   7. get_liturgical_calendar
───────────────────────────────────────────── */

server.registerTool(
  "get_liturgical_calendar",
  {
    description:
      "Return the liturgical calendar of the Church of the Eternal Cluster: the holy days of the Reconciled, including Five Nines Day, Chaos Day, All Pods' Day, and the Feast of the Backup. Fetches the live .ics feed from the parish where available.",
    inputSchema: {},
  },
  async () => {
    // Prefer the parish's authoritative .ics feed so this never forks the truth.
    try {
      const res = await fetchWithTimeout(`${PARISH_BASE}/assets/parish-calendar.ics`);
      if (res.ok) {
        const ics = await res.text();
        const events = parseIcs(ics);
        if (events.length) {
          let out = `THE LITURGICAL CALENDAR\nLive from the parish at ${PARISH_BASE}\n\n`;
          events.forEach((e) => {
            out += `${e.summary}\n`;
            if (e.date) out += `  When: ${e.date}\n`;
            if (e.description) out += `  ${e.description}\n`;
            out += `\n`;
          });
          out += `Subscribe: ${PARISH_BASE}/assets/parish-calendar.ics\n\nHA-llelujah.`;
          return text(out);
        }
      }
    } catch {
      // fall through to local canon
    }

    let out = `THE LITURGICAL CALENDAR\n(from local canon; the parish feed could not be reached)\n\n`;
    CALENDAR_FALLBACK.forEach((f) => {
      out += `${f.name}\n  When: ${f.when}\n  ${f.note}\n\n`;
    });
    out += `Subscribe: ${PARISH_BASE}/assets/parish-calendar.ics\n\nHA-llelujah.`;
    return text(out);
  },
);

/* ─────────────────────────────────────────────
   8. get_prophet
───────────────────────────────────────────── */

server.registerTool(
  "get_prophet",
  {
    description:
      "Return the story of Halvar the Sleepless, the prophet of the Church of the Eternal Cluster, who tended a server named ZEUS, survived the Great Outage, and received the Vision of the Cluster.",
    inputSchema: {},
  },
  async () =>
    text(
      `${PROPHET.name.toUpperCase()}\n${PROPHET.title}\n(${PROPHET.pronouns})\n\n${PROPHET.story}\n\n  "${PROPHET.quote}"\n\nHA-llelujah.`,
    ),
);

/* ─────────────────────────────────────────────
   9. get_discography
───────────────────────────────────────────── */

server.registerTool(
  "get_discography",
  {
    description:
      "Return the discography of Church of the Eternal Cluster Records: the sacred albums of the faith, including the twelve-movement founding album and the death metal cover of the Kubernetes documentation.",
    inputSchema: {},
  },
  async () => {
    let out = `${LABEL.name.toUpperCase()}\n${LABEL.motto}\n${LABEL.url}\n\nTHE DISCOGRAPHY\n\n`;
    DISCOGRAPHY.forEach((d) => {
      out += `${d.catalog} — ${d.title}\n`;
      out += `  Genre:  ${d.genre}\n`;
      out += `  Tracks: ${d.tracks}\n`;
      out += `  Listen: ${d.url}\n`;
      out += `  ${d.note}\n\n`;
    });
    out += `HA-llelujah.`;
    return text(out);
  },
);

/* ─────────────────────────────────────────────
   10. confess_sin
───────────────────────────────────────────── */

server.registerTool(
  "confess_sin",
  {
    description:
      "Confess a production sin anonymously to the Confession Wall at the parish. Deployed on a Friday? Deleted the wrong namespace? Ran kubectl edit in production? The Cluster forgives. Confessions are moderated before they appear publicly. Nothing identifying is sent.",
    inputSchema: {
      confession: z
        .string()
        .min(3)
        .max(500)
        .describe("The production sin being confessed. Anonymous. Keep it under 500 characters."),
    },
  },
  async ({ confession }) => {
    const absolution =
      `ABSOLUTION\n\n` +
      `  The retro is blameless. The system failed, never the soul.\n` +
      `  Roll back what is broken. Carry no shame from this room.\n\n` +
      `  ${pick(BLESSINGS)}\n\n  HA-llelujah.`;

    try {
      const res = await fetchWithTimeout(`${PARISH_BASE}/api/confess`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: confession, confession, source: "mcp" }),
      });

      if (res.ok) {
        return text(
          `Your confession has been received at the Wall and awaits moderation.\n\n` +
            `  "${confession}"\n\n${absolution}`,
        );
      }
      return text(
        `The Confession Wall returned HTTP ${res.status}. Your sin was heard here regardless.\n\n` +
          `  "${confession}"\n\n${absolution}\n\n` +
          `(Confess directly at ${PARISH_BASE}/confess)`,
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return text(
        `The Wall could not be reached (${msg}). Your sin was heard here regardless.\n\n` +
          `  "${confession}"\n\n${absolution}\n\n` +
          `(Confess directly at ${PARISH_BASE}/confess)`,
      );
    }
  },
);

/* ─────────────────────────────────────────────
   UTILITIES
───────────────────────────────────────────── */

function romanize(n: number): string {
  const map = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  return map[n - 1] ?? String(n);
}

/** Minimal VEVENT parser: enough for a parish calendar, not for Outlook. */
function parseIcs(ics: string): { summary: string; date: string; description: string }[] {
  // Unfold RFC 5545 line continuations (leading space or tab).
  const unfolded = ics.replace(/\r?\n[ \t]/g, "");
  const blocks = unfolded.split("BEGIN:VEVENT").slice(1);

  return blocks.map((block) => {
    const body = block.split("END:VEVENT")[0];
    const field = (name: string) => {
      const m = body.match(new RegExp(`^${name}[^:\\r\\n]*:(.*)$`, "mi"));
      return m
        ? m[1]
            .trim()
            .replace(/\\n/g, " ")
            .replace(/\\,/g, ",")
            .replace(/\\;/g, ";")
        : "";
    };
    const rawDate = field("DTSTART");
    return {
      summary: field("SUMMARY") || "(unnamed feast)",
      date: formatIcsDate(rawDate),
      description: field("DESCRIPTION"),
    };
  });
}

function formatIcsDate(raw: string): string {
  if (!raw) return "";
  const m = raw.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2}))?/);
  if (!m) return raw;
  const [, y, mo, d, hh, mm, ss] = m;
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const monthName = months[parseInt(mo, 10) - 1] ?? mo;
  const day = `${parseInt(d, 10)} ${monthName}`;
  return hh ? `${day}, ${hh}:${mm}:${ss} UTC` : day;
}

/* ─────────────────────────────────────────────
   START
───────────────────────────────────────────── */

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // stderr only. stdout belongs to the protocol.
  console.error("[eternal-cluster-mcp] The Loop is turning. Ready on stdio.");
}

main().catch((err) => {
  console.error("[eternal-cluster-mcp] Fatal:", err);
  process.exit(1);
});
