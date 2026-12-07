"""Find the scene cuts in a video with FrameProbe Video Scene Splitter.

    pip install "apify-client>=3"
    APIFY_TOKEN=your_token python video_scene_splitter.py

Costs $0.03 on the 8-second sample clip: $0.01 a run plus $0.02 for one started video minute.
"""
import os
from decimal import Decimal

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("frameprobe/video-scene-splitter").call(
    run_input={
        # Direct links to video files. A YouTube, TikTok or Instagram PAGE link will not work:
        # pass a scraper run's dataset ID in "datasetId" instead.
        "videoUrls": ["https://api.apify.com/v2/key-value-stores/Bfr82R8zp35dJRkcL/records/autotest-clip.mp4"],
        "maxVideos": 1,
        "includeKeyframes": False,  # boundaries and the probe report only, no images
    },
    max_total_charge_usd=Decimal("0.10"),
)
if run is None or run.status != "SUCCEEDED":
    raise SystemExit(f"run did not succeed: {run and run.status}")

for row in client.dataset(run.default_dataset_id).iterate_items():
    if row["status"] != "ok":
        print(row["url"], row["status"], row["error"])
        continue
    print(f"{row['url']}: {row['sceneCount']} scenes, {row['durationSeconds']} s")
    for scene in row["scenes"]:
        end = scene["endSeconds"]  # None on the last scene when the file reports no duration
        print(f"  {scene['startSeconds']:7.2f} to {'end' if end is None else f'{end:7.2f}'}")
