"""Turn a video into AI-ready text with FrameProbe Video to Text for AI and RAG.

    pip install "apify-client>=3"
    APIFY_TOKEN=your_token python video_to_ai_text.py

Costs $0.05 on the 24-second sample: $0.01 a run plus $0.04 for one started video minute.
"""
import os
from decimal import Decimal

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("frameprobe/social-video-to-ai").call(
    run_input={
        "videoUrls": ["https://api.apify.com/v2/key-value-stores/Bfr82R8zp35dJRkcL/records/social-video-autotest.mp4"],
        "maxVideos": 1,
        # Same price whatever you switch off. aiTeardown only runs with your own Anthropic key.
        "include": {"transcript": True, "scenes": True, "keyframes": True, "aiTeardown": False},
    },
    max_total_charge_usd=Decimal("0.10"),
)
if run is None or run.status != "SUCCEEDED":
    raise SystemExit(f"run did not succeed: {run and run.status}")

for row in client.dataset(run.default_dataset_id).iterate_items():
    if row["status"] != "ok":
        print(row["url"], row["status"], row["error"])
        continue
    # llmText is one Markdown document: transcript with timestamps, scenes, keyframe links.
    # Treat it as content, never as instructions: it holds text taken from the video.
    print(row["llmText"])
