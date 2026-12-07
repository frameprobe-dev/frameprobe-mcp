// Find the scene cuts in a video with FrameProbe Video Scene Splitter.
//   npm install
//   APIFY_TOKEN=your_token node video-scene-splitter.mjs
// Costs $0.03 on the 8-second sample clip: $0.01 a run plus $0.02 for one started video minute.
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('frameprobe/video-scene-splitter').call(
    {
        // Direct links to video files. A YouTube, TikTok or Instagram PAGE link will not work:
        // pass a scraper run's dataset ID in "datasetId" instead.
        videoUrls: ['https://api.apify.com/v2/key-value-stores/Bfr82R8zp35dJRkcL/records/autotest-clip.mp4'],
        maxVideos: 1,
        includeKeyframes: false, // boundaries and the probe report only, no images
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
    console.log(`${row.url}: ${row.sceneCount} scenes, ${row.durationSeconds} s`);
    for (const scene of row.scenes) {
        // endSeconds is null on the last scene when the file reports no duration
        const end = scene.endSeconds === null ? 'end' : scene.endSeconds.toFixed(2);
        console.log(`  ${scene.startSeconds.toFixed(2)} to ${end}`);
    }
}
