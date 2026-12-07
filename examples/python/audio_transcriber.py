"""Transcribe an audio or video file with FrameProbe Audio & Video Transcriber.

    pip install "apify-client>=3"
    APIFY_TOKEN=your_token python audio_transcriber.py

Costs $0.019 on the 11-second sample: $0.01 a run plus $0.009 for one started audio minute.
"""
import os
from decimal import Decimal

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("frameprobe/audio-video-transcriber").call(
    run_input={
        "mediaUrls": ["https://api.apify.com/v2/key-value-stores/Bfr82R8zp35dJRkcL/records/transcriber-autotest-speech.mp3"],
        "maxFiles": 1,
        # "language": "en",  # leave out to detect it
    },
    max_total_charge_usd=Decimal("0.10"),
)
if run is None or run.status != "SUCCEEDED":
    raise SystemExit(f"run did not succeed: {run and run.status}")

for row in client.dataset(run.default_dataset_id).iterate_items():
    if row["status"] != "transcribed":  # no_speech, no_audio, failed or skipped
        print(row["source"], row["status"], row["reason"], row["error"])
        continue
    print(f"{row['source']} ({row['language']}, {row['wordCount']} words)")
    for seg in row["segments"]:
        print(f"  [{seg['startSeconds']:6.1f}] {seg['text']}")
