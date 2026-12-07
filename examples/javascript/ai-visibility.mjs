// Check whether Claude names a brand with FrameProbe AI Brand Visibility Checker.
//   npm install
//   APIFY_TOKEN=your_token ANTHROPIC_API_KEY=your_key node ai-visibility.mjs
// Costs $0.04 here (one prompt asked 3 times: $0.01 a run plus $0.01 per answer checked), plus
// Anthropic's own charge for 3 short answers on your key. A run with no key charges nothing.
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('frameprobe/ai-visibility').call(
    {
        brand: 'Acme CRM',
        competitors: ['HubSpot', 'Pipedrive'],
        prompts: ['best CRM for a small business'],
        samples: 3,
        // Your own key; at least one of openaiApiKey, anthropicApiKey, perplexityApiKey, geminiApiKey.
        anthropicApiKey: process.env.ANTHROPIC_API_KEY,
        anthropicModel: 'claude-haiku-5-5', // a smaller model keeps your Anthropic bill small
    },
    { maxTotalChargeUsd: 0.1 },
);
if (run.status !== 'SUCCEEDED') throw new Error(`run did not succeed: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const row of items) {
    if (row.rowType === 'notice') { // no API key given: nothing was asked or charged
        console.log(row.status, row.error);
    } else if (row.rowType === 'summary') {
        console.log('summary:', JSON.stringify(row.summary));
    } else if (row.status === 'answered') {
        console.log(`${row.provider} sample ${row.sample}: named=${row.brandMentioned} position=${row.brandPosition} order=${row.trackedBrandsInOrder}`);
    } else {
        console.log(`${row.provider} ${row.status}: ${row.reason}`);
    }
}
