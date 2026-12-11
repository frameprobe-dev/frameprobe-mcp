# Directory submissions: official MCP Registry, Smithery, Glama, mcp.so

Read on 2026-12-07. Each directory's pages were fetched that day; what they said, what they did not
say, and where they disagree is written next to each field. The repo is public under the GitHub
organization `frameprobe-dev` (filled in 2026-12-10).

## 0. Official MCP Registry (registry.modelcontextprotocol.io), added 2026-12-10

Free. The record is `server.json` in this repo, name `io.github.frameprobe-dev/frameprobe-mcp`,
one `streamable-http` remote pointing at the Server URL below. Glama says it imports Registry
entries hourly, so this one listing can feed others.

**The catch, from the registry's authentication docs read 2026-12-10:** `frameprobe-dev` is a GitHub
organization, and *"`mcp-publisher login github` cannot currently publish to an organization
namespace."* The browser sign-in only grants the personal `io.github.<username>/*` namespace. The
org namespace needs the Owner role on the org plus a token login:
`mcp-publisher login github --token <TOKEN>`, with a fine-grained token whose resource owner is
`frameprobe-dev` and whose only permission is *Organization permissions > Members > Read-only*
(no repository access needed). A classic token with `read:org` also works.
The registry verifies that the publisher owns the name, not the URL, so listing a preset of Apify's
endpoint is allowed by its rules.

**Read this first.** All four listings point at the same server: Apify's hosted MCP server at
`https://mcp.apify.com`, with FrameProbe's 13 Actors chosen through the `tools` parameter. We do not
run a server of our own. Apify's general server may already be listed on these directories under
Apify's name. Our listing is a preset of it, so every description below says that plainly, and never
implies we operate the endpoint.

## Shared copy (paste into any form)

| Field | Value |
|---|---|
| Name | `FrameProbe` |
| Display name | `FrameProbe: video, audio and AI visibility tools` |
| Repository URL | `https://github.com/frameprobe-dev/frameprobe-mcp` |
| Server URL (remote, streamable HTTP) | `https://mcp.apify.com?tools=frameprobe/video-scene-splitter,frameprobe/audio-video-transcriber,frameprobe/subtitle-generator,frameprobe/social-video-to-ai,frameprobe/video-to-gif-thumbnails,frameprobe/audio-extractor,frameprobe/video-converter,frameprobe/reel-teardown,frameprobe/ad-teardown,frameprobe/ai-visibility,frameprobe/instagram-audit,frameprobe/shopify-catalog,frameprobe/flight-fare-history-api` |
| Auth | OAuth sign-in to Apify on first connection, or `Authorization: Bearer <APIFY_TOKEN>` |
| Homepage | `https://apify.com/frameprobe` |
| License | MIT |
| Category | Media & Design (fallback: Developer Tools) |
| Tags | `video`, `audio`, `transcription`, `subtitles`, `scene-detection`, `ffmpeg`, `whisper`, `rag`, `ai-visibility`, `apify` |

**Short description (under 160 characters):**

> Scene detection, transcription, subtitles, GIFs, audio extraction, video compression, video-to-text for RAG and AI brand visibility, as MCP tools via Apify.

**Long description:**

> FrameProbe is a set of 13 pay-per-use tools on Apify for video, audio and AI data. An MCP client
> can call them through Apify's hosted MCP server: find every scene change in a video and save a
> keyframe per scene, transcribe speech with timestamps, write SRT and VTT subtitles, make GIFs and
> thumbnails, pull MP3, WAV or M4A audio out of a video, compress or convert video to MP4 or WebM,
> turn a video into one Markdown document for ChatGPT, Claude or a RAG index, and check whether AI
> assistants name your brand when your buyers ask them questions.
>
> The server is Apify's (`mcp.apify.com`); this listing loads only FrameProbe's Actors. You sign in
> with your own Apify account and pay per file or per minute on it, starting at $0.01 a run. Files
> that fail are listed with the reason and are not charged. YouTube, TikTok and Instagram page links
> usually cannot be fetched from cloud servers: pass a direct file link or a scraper run's dataset.

**Server config JSON (for forms that ask for one):**

```json
{
  "mcpServers": {
    "frameprobe": {
      "url": "https://mcp.apify.com?tools=frameprobe/video-scene-splitter,frameprobe/audio-video-transcriber,frameprobe/subtitle-generator,frameprobe/social-video-to-ai,frameprobe/video-to-gif-thumbnails,frameprobe/audio-extractor,frameprobe/video-converter,frameprobe/reel-teardown,frameprobe/ad-teardown,frameprobe/ai-visibility,frameprobe/instagram-audit,frameprobe/shopify-catalog,frameprobe/flight-fare-history-api"
    }
  }
}
```

## 1. mcp.so (the one with a working submit form)

**Source:** `https://mcp.so/submit`, read 2026-12-07.

The page says: *"You can list MCP servers (with their GitHub repository), remote MCP servers (a hosted
endpoint URL), MCP clients, AI products, CLI tools, Agent Skills and Loops."* It has four tabs: MCP
Server, **Remote Server** (`/submit?type=remote-server`), MCP Client and AI Product.

| Field the page showed | Fill with |
|---|---|
| Type tab | **Remote Server** |
| Repository URL (marked required on the MCP Server tab) | `https://github.com/frameprobe-dev/frameprobe-mcp` |
| Name | `FrameProbe` |

**What the fetch could not show.** The form loads its other fields in the browser, so the Remote
Server tab's endpoint field, description, tags, category and avatar were not visible. The homepage
FAQ says: *"Enter your repository or server URL and we fetch the details; you can then review the
name, description, config and tools before submitting."* So expect the rest to be pre-filled from the
repo and the URL; correct them from the shared copy above. The homepage's top categories are
Developer Tools, AI & Agents, Cloud & Infrastructure, Memory & Knowledge, Media & Design. Those are
navigation links, not confirmed form options.

**Where sources disagree.** The submit page offers a **$39 paid option** (*"Publish immediately
without review"*, verified badge, featured placement, dofollow link). The homepage FAQ says
*"Listings go live after review."* The free path's review time is not stated anywhere read.
**Use the free path.** The $39 option is a spend and is not part of this plan.

**Login:** a "Sign In" link at `/sign-in`; the methods were not visible. Expect GitHub.

**Steps:**
1. Sign in at `https://mcp.so/sign-in` with the GitHub account that owns the repo.
2. Open `https://mcp.so/submit?type=remote-server`.
3. Paste the Repository URL and the Server URL; let it fetch.
4. Check name, short and long description, config and tools against the shared copy above.
5. Submit on the free path. Do not pay.

## 2. Glama

**Sources:** `https://glama.ai/mcp/servers`, `https://glama.ai/mcp/servers/submit`,
`https://glama.ai/mcp/connectors`, `https://glama.ai/mcp/reference`, `https://glama.ai/support`, all
read 2026-12-07.

**Glama splits listings in two.** From `/mcp/reference`: *"Where `Servers` describes source code you
can run, a connector describes a running deployment: its URL, transport, authentication scheme and
the tools it advertises."* And: *"Only approved connectors reachable over streamable HTTP are
listed."*

Our repo holds no server code, so it is not a Server in Glama's sense. It fits **Connectors**, which
has an approval gate. The endpoint's operator is Apify, not us, and Glama's pages do not say whether
a non-operator can submit a connector.

**What could not be found.** No page read gives the submission steps, the form fields, a login
method, or a `glama.json` format. `/mcp/servers/submit` rendered as a search view, not a form, in the
fetch (it may be built in the browser). The "Add Server" and "Add Connector" buttons exist; their
forms were not visible. **No `glama.json` is added to the repo**, because its format is not
documented on any page read and guessing one is worse than leaving it out.

**Steps:**
1. Sign in at `https://glama.ai/sign-in` (methods not stated; expect GitHub).
2. Open `https://glama.ai/mcp/connectors` and choose **Add Connector**.
3. Fill what it asks from the shared copy above. URL: the Server URL. Transport: streamable HTTP.
   Auth: OAuth.
4. If the form refuses a URL we do not operate, or asks for proof of ownership, stop. Ask
   `support@glama.ai`, the only contact the site gives, whether a preset of a third party's hosted
   server can be listed, and record the answer here.

## 3. Smithery: no public submission path found

**Sources:** `https://smithery.ai` and `https://smithery.ai/future`, read 2026-12-07.
`https://smithery.ai/docs`, `/new`, `/docs/build/publish`, `/docs/build/deployments` and
`/docs/build/external` all returned **404**.

The homepage says *"Smithery is now part of Arcade"* and its Docs link goes to `docs.arcade.dev`.
`/future` says: *"On October 31, 2026, we're shutting down Smithery's connection management services.
Smithery will remain as a public (non-proxied) MCP registry"*, with *"A curated set of verified
servers, whose registry pages will show direct MCP URLs."*

**So Smithery is now curated, and no page read says how a server gets in.** Arcade's "Bring your own
MCP server" guide registers a remote server into a private Arcade project (two required fields: ID
and URI). That is not a public listing and is not worth doing for discovery.

**Steps:**
1. Do not create an account yet.
2. If a listing is still wanted, email the address `/future` gives for questions
   (`ani` at `smithery.ai`) and ask whether a preset of Apify's hosted server can be added to the
   verified set. Use the shared short description and the repo URL.
3. Record the answer here.

## Order

1. Push this repo to `https://github.com/frameprobe-dev/frameprobe-mcp` (public). Done 2026-12-07.
   Push again after `server.json` is committed.
2. Official MCP Registry: `mcp-publisher publish` with the token login in section 0.
3. mcp.so: the only directory with a confirmed self-serve form for remote servers.
4. Glama: Add Connector; stop and email support if ownership blocks it. Check first whether it
   already imported the Registry entry.
5. Smithery: email only.
