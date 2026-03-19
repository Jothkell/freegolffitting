# freegolffitting (MVP Frontend)

Next.js + Tailwind + Three.js scaffold for Free Golf Fitting.

## Env
Create `.env.local`:
```
NEXT_PUBLIC_API_BASE=https://api.freegolffitting.com
NEXT_PUBLIC_CDN_BASE=https://cdn.freegolffitting.com
```

## Dev
```
npm i
npm run dev
```

Visit `/report/demo` after uploading `demo.gltf` and `demo-metrics.json` to your CDN.

Core metrics expected in `<id>-metrics.json` (any missing are simply hidden):
- `tempo.ratio` (number)
- `swing_plane_deg` (number)
- `club_head_peak_speed_mph` (number) — or provide `club_head_peak_speed_mps`/`_ms` or `club_head_peak_speed_kph`/`_kmh` and it will convert to mph.
