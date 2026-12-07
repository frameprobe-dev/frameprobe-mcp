# Claude Desktop and claude.ai

Claude Desktop does not accept a remote server URL in `claude_desktop_config.json`. Add it as a custom connector instead. The connector works in both Claude Desktop and claude.ai.

1. Open **Settings > Connectors** and choose **Add custom connector**.
2. Name: `FrameProbe`.
3. URL (all 13 tools; delete any you do not want):

   ```
   https://mcp.apify.com?tools=frameprobe/video-scene-splitter,frameprobe/audio-video-transcriber,frameprobe/subtitle-generator,frameprobe/social-video-to-ai,frameprobe/video-to-gif-thumbnails,frameprobe/audio-extractor,frameprobe/video-converter,frameprobe/reel-teardown,frameprobe/ad-teardown,frameprobe/ai-visibility,frameprobe/instagram-audit,frameprobe/shopify-catalog,frameprobe/flight-fare-history-api
   ```

4. Save, then sign in to Apify in the browser window that opens (OAuth). No token goes in any file.
5. In a new conversation, ask: `Use frameprobe--video-scene-splitter to find the scene cuts in https://api.apify.com/v2/key-value-stores/Bfr82R8zp35dJRkcL/records/autotest-clip.mp4`.

If the tools do not appear, check that they are not blocked in the connector's tool permissions, and restart the app. Apify's troubleshooting page: https://docs.apify.com/integrations/claude-desktop

The menu names above are Claude's at the time of writing and can move. Apify's guide to the same steps: https://docs.apify.com/integrations/claude-ai
