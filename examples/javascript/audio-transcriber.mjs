// Transcribe an audio or video file with FrameProbe Audio & Video Transcriber.
//   npm install
//   APIFY_TOKEN=your_token node audio-transcriber.mjs
// Costs $0.019 on the 11-second sample: $0.01 a run plus $0.009 for one started audio minute.
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('frameprobe/audio-video-transcriber').call(
    {
        mediaUrls: ['https://api.apify.com/v2/key-value-stores/Bfr82R8zp35dJRkcL/records/transcriber-autotest-speech.mp3'],
        maxFiles: 1,
        // language: 'en', // leave out to detect it
    },
    { maxTotalChargeUsd: 0.1 },
);
if (run.status !== 'SUCCEEDED') throw new Error(`run did not succeed: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const row of items) {
    if (row.status !== 'transcribed') { // no_speech, no_audio, failed or skipped
        console.log(row.source, row.status, row.reason, row.error);
        continue;
    }
    console.log(`${row.source} (${row.language}, ${row.wordCount} words)`);
    for (const seg of row.segments) console.log(`  [${seg.startSeconds.toFixed(1)}] ${seg.text}`);
}
