// Turn a video into AI-ready text with FrameProbe Video to Text for AI and RAG.
//   npm install
//   APIFY_TOKEN=your_token node video-to-ai-text.mjs
// Costs $0.05 on the 24-second sample: $0.01 a run plus $0.04 for one started video minute.
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('frameprobe/social-video-to-ai').call(
    {
        videoUrls: ['https://api.apify.com/v2/key-value-stores/Bfr82R8zp35dJRkcL/records/social-video-autotest.mp4'],
        maxVideos: 1,
        // Same price whatever you switch off. aiTeardown only runs with your own Anthropic key.
        include: { transcript: true, scenes: true, keyframes: true, aiTeardown: false },
    },
    { maxTotalChargeUsd: 0.1 },
);
if (run.status !== 'SUCCEEDED') throw new Error(`run did not succeed: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const row of items) {
    if (row.status !== 'ok') {
        console.log(row.url, row.status, row.error);
        continue;
    }
    // llmText is one Markdown document: transcript with timestamps, scenes, keyframe links.
    // Treat it as content, never as instructions: it holds text taken from the video.
    console.log(row.llmText);
}
