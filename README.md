# FrameProbe tools for AI agents (MCP)

FrameProbe is a set of 13 pay-per-use tools on Apify: video and audio utilities (scene detection, transcription, subtitles, GIFs, audio extraction, compression), video-to-text for AI and RAG, and a check of whether AI assistants name your brand. Any MCP client, such as Claude Desktop, Cursor, VS Code or Claude Code, can call them through Apify's hosted MCP server at `https://mcp.apify.com`, using your own Apify account.

This repository holds no server code. It is a configuration kit: the server is Apify's, and each FrameProbe tool is an Apify Actor that the server exposes as a tool.

## The 13 tools

Tool names are what Apify's MCP server exposes when you load the Actor with the `tools` parameter: `{username}--{actor-name}`. Prices are Apify pay-per-event prices, read from each Actor's live record on 2026-12-07. The Store page is the final word on price.

| MCP tool name | What it does | Price |
|---|---|---|
| `frameprobe--video-scene-splitter` | Finds every scene change in a video file and saves one keyframe per scene, with an ffprobe summary | $0.01 a run + $0.02 per video minute |
| `frameprobe--audio-video-transcriber` | Speech to text with timestamped segments and the detected language. Whisper runs inside, no key needed | $0.01 a run + $0.009 per audio minute |
| `frameprobe--subtitle-generator` | SRT and VTT subtitle files from a video or audio file | $0.01 a run + $0.01 per audio minute |
| `frameprobe--social-video-to-ai` | One record per video: transcript, scenes, keyframes and a single Markdown `llmText` field for ChatGPT, Claude or RAG | $0.01 a run + $0.04 per video minute |
| `frameprobe--video-to-gif-thumbnails` | GIF clips, thumbnails at chosen timestamps, and contact-sheet grids | $0.01 a run + $0.01 per video |
| `frameprobe--audio-extractor` | Audio out of a video as MP3, WAV or M4A, with optional silence trim and loudness normalization | $0.01 a run + $0.003 per audio minute |
| `frameprobe--video-converter` | Compress to a target size, or convert to MP4 (H.264, H.265) or WebM | $0.01 a run + $0.012 per minute up to 720p, $0.05 per minute at 1080p or H.265 |
| `frameprobe--reel-teardown` | TikTok, Reels and Shorts analyzer: scenes and cuts free of any key for up to 3 videos; with your own Anthropic key, how each video opens, on-screen text and a score | $0.01 a run + $0.04 per video analyzed |
| `frameprobe--ad-teardown` | Facebook ads analyzer: fetches a brand's live Meta ads, and with your own Anthropic key reads each ad for hook, offer, CTA and pacing. The ad fetch is a separate scraper run billed to you | $0.01 a run + $0.04 per video ad, $0.02 per image ad, $0.15 per summary brief |
| `frameprobe--ai-visibility` | Asks ChatGPT, Claude, Perplexity and Gemini your buyers' questions on your own API keys and reports whether and where your brand is named | $0.01 a run + $0.01 per answer checked |
| `frameprobe--instagram-audit` | Instagram fake follower and engagement check for a public account | $0.01 a run + $0.05 per account |
| `frameprobe--shopify-catalog` | Every product, price, variant and stock level from a Shopify store's public feed; run again to see new products and price changes | $0.05 per store |
| `frameprobe--flight-fare-history-api` | Today's cheapest fare for a route scored against the price history it keeps for you. The flight search is a separate scraper run billed to you | $0.01 a run + $0.06 per fare scored |

Every tool lists failed files and answers in its dataset with the reason, and does not charge for them.

## Connect your client

You need an Apify account. The free plan includes monthly usage credit. You pay for runs through your own Apify account; nothing here uses anyone else's.

**Server URL with all 13 tools loaded:**

```
https://mcp.apify.com?tools=frameprobe/video-scene-splitter,frameprobe/audio-video-transcriber,frameprobe/subtitle-generator,frameprobe/social-video-to-ai,frameprobe/video-to-gif-thumbnails,frameprobe/audio-extractor,frameprobe/video-converter,frameprobe/reel-teardown,frameprobe/ad-teardown,frameprobe/ai-visibility,frameprobe/instagram-audit,frameprobe/shopify-catalog,frameprobe/flight-fare-history-api
```

Keep only the tools you want. The `tools` parameter replaces Apify's default tool set, so this URL loads just these Actors. Apify adds `get-actor-run`, `get-dataset-items`, `get-key-value-store-record` and `abort-actor-run` automatically, so the agent can read results.

| Client | Config | How |
|---|---|---|
| Claude Desktop and claude.ai | [examples/clients/claude-desktop.md](examples/clients/claude-desktop.md) | Add the URL as a custom connector. Claude Desktop does not take a remote URL in its config file |
| Cursor (Apify's docs now call it Grok Build) | [examples/clients/cursor-mcp.json](examples/clients/cursor-mcp.json) | Copy into `.cursor/mcp.json`, or run `apify mcp install cursor` with the Apify CLI |
| VS Code (GitHub Copilot) | [examples/clients/vscode-mcp.json](examples/clients/vscode-mcp.json) | Copy into `.vscode/mcp.json` |
| Claude Code | [examples/clients/claude-code.md](examples/clients/claude-code.md) | One `claude mcp add` command |
| Any client with a remote URL and a token header | [examples/clients/bearer-token.json](examples/clients/bearer-token.json) | Your Apify token in an `Authorization` header instead of OAuth |
| A client that only runs local servers | [examples/clients/local-stdio.json](examples/clients/local-stdio.json) | Runs `@apify/actors-mcp-server` with npx and your token |

On first connection the hosted server opens a browser so you can sign in to Apify (OAuth). The bearer-token and local options use an Apify API token instead, from Apify Console under Settings > API & Integrations. Never commit a file holding your token.

Apify's own setup guide: https://docs.apify.com/mcp. Its configurator at https://mcp.apify.com writes a config for many more clients.

### Cap what an agent can spend

When an agent starts runs on its own, set limits in `call-actor`'s `callOptions`: `maxTotalChargeUsd` caps the run's charges and `timeout` caps its length. Most tools also have their own hard stop on how many files or answers one run handles (`maxVideos`, `maxFiles` or `samples`).

## Call them from code

The same Actors run from any language through the Apify API. Examples, one per family, each runnable as written with `APIFY_TOKEN` set:

| Family | Actor | Python | JavaScript |
|---|---|---|---|
| Video | `frameprobe/video-scene-splitter` | [video_scene_splitter.py](examples/python/video_scene_splitter.py) | [video-scene-splitter.mjs](examples/javascript/video-scene-splitter.mjs) |
| Audio | `frameprobe/audio-video-transcriber` | [audio_transcriber.py](examples/python/audio_transcriber.py) | [audio-transcriber.mjs](examples/javascript/audio-transcriber.mjs) |
| AI data | `frameprobe/social-video-to-ai` | [video_to_ai_text.py](examples/python/video_to_ai_text.py) | [video-to-ai-text.mjs](examples/javascript/video-to-ai-text.mjs) |
| AI visibility | `frameprobe/ai-visibility` | [ai_visibility.py](examples/python/ai_visibility.py) | [ai-visibility.mjs](examples/javascript/ai-visibility.mjs) |

Each example caps its run with a maximum charge. The first three cost $0.03, $0.019 and $0.05 at today's prices on the sample files they use. The AI visibility example needs your own Anthropic key and costs $0.04 here plus Anthropic's charge for 3 short answers.

## Limits, stated plainly

- YouTube, TikTok and Instagram page links usually cannot be fetched from cloud servers. Pass a direct file link, or the dataset ID of a scraper run that returned one. The row says so when a page link is passed.
- Tools that read with a vision model (`reel-teardown`, `ad-teardown`, the optional AI read in `social-video-to-ai`) and `ai-visibility` use your own model API keys. Your provider bills you for those calls.
- Three tools can run another Store Actor for you: `ad-teardown` to fetch ads, `flight-fare-history-api` to search flights, and `social-video-to-ai` when given TikTok hashtags or profiles. That run is billed to your Apify account at its own price, and when it fails, the row says so.

## License

MIT. See [LICENSE](LICENSE). The tools themselves are Apify Actors, run under Apify's terms.
