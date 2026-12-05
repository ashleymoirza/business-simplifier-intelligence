# Build Demo Video — Placeholder

Replace this file with your own property walkthrough video.

## Required

- **File name:** `build-demo.mp4`
- **Location:** `app/public/build-demo.mp4`
- **Format:** MP4 (H.264), 16:9, 1920x1080 or 1280x720
- **Duration:** 30–90 seconds
- **Size:** keep under 25 MB for fast loading

## What to Show

1. Exterior approach and parking
2. The lagoon view from the deck
3. Each room type in turn (Lagoon Suite, Dune Rooms, Family Villa)
4. Pool and braai area
5. Kitchen and living space

## Also Required

- `app/public/video-poster.jpg` — 1200x630 poster frame shown before playback

## Notes

The hero player is configured with `autoPlay`, `muted={false}`, `controls` and
`playsInline`. Because it is unmuted, browsers may block autoplay until the
guest interacts with the page — the native controls and the Expand button are
always available as a fallback.