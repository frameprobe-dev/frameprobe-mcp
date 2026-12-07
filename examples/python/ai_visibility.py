"""Check whether Claude names a brand with FrameProbe AI Brand Visibility Checker.

    pip install "apify-client>=3"
    APIFY_TOKEN=your_token ANTHROPIC_API_KEY=your_key python ai_visibility.py

Costs $0.04 here (one prompt asked 3 times: $0.01 a run plus $0.01 per answer checked), plus
Anthropic's own charge for 3 short answers on your key. A run with no key charges nothing.
"""
import os
from decimal import Decimal

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("frameprobe/ai-visibility").call(
    run_input={
        "brand": "Acme CRM",
        "competitors": ["HubSpot", "Pipedrive"],
        "prompts": ["best CRM for a small business"],
        "samples": 3,
        # Your own key; at least one of openaiApiKey, anthropicApiKey, perplexityApiKey, geminiApiKey.
        "anthropicApiKey": os.environ["ANTHROPIC_API_KEY"],
        "anthropicModel": "claude-haiku-5-5",  # a smaller model keeps your Anthropic bill small
    },
    max_total_charge_usd=Decimal("0.10"),
)
if run is None or run.status != "SUCCEEDED":
    raise SystemExit(f"run did not succeed: {run and run.status}")

for row in client.dataset(run.default_dataset_id).iterate_items():
    if row["rowType"] == "notice":  # no API key given: nothing was asked or charged
        print(row["status"], row["error"])
    elif row["rowType"] == "summary":
        print("summary:", row["summary"])
    elif row["status"] == "answered":
        print(f"{row['provider']} sample {row['sample']}: named={row['brandMentioned']} "
              f"position={row['brandPosition']} order={row['trackedBrandsInOrder']}")
    else:
        print(f"{row['provider']} {row['status']}: {row['reason']}")
