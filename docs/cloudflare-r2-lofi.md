# Stream & Cache Lofi Audio on Cloudflare R2

## 1. Create an R2 Bucket & Custom Domain
1. In **Cloudflare Dashboard → R2 Object Storage**, create a bucket (e.g. `blinky-media`).
2. Under **Settings → Public Access → Custom Domains**, connect a subdomain on your Cloudflare zone (e.g. `cdn.yourdomain.com`). Do **not** use the `r2.dev` dev URL in production.

## 2. Upload the Audio File with Cache Headers
Run the helper script (prompts for Cloudflare login via Wrangler if needed):
```bash
chmod +x scripts/upload-lofi-r2.sh
./scripts/upload-lofi-r2.sh blinky-media audio/lofi-v1.m4a public/audio/lofi.m4a
```
This uploads the file with:
- `Content-Type: audio/mp4`
- `Cache-Control: public, max-age=31536000, immutable`

## 3. Configure R2 Bucket CORS
Under **R2 Bucket → Settings → CORS Policy**, add:
```json
[
  {
    "AllowedOrigins": ["https://yourdomain.com", "http://localhost:3000"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["Range"],
    "ExposeHeaders": ["Content-Range", "Accept-Ranges", "Content-Length", "ETag"],
    "MaxAgeSeconds": 86400
  }
]
```

## 4. Enable Cloudflare Edge Caching for `.m4a`
Because `.m4a` is not in Cloudflare's default cached-extensions list, add a **Cache Rule** (*Caching → Cache Rules*):
- **Rule name**: `Cache R2 Lofi Audio`
- **When**: `Hostname equals cdn.yourdomain.com` and `URI Path starts with /audio/`
- **Cache eligibility**: `Eligible for cache`
- **Edge TTL**: `Use cache-control header if present`

## 5. Point Blinky to the R2 URL
Set the environment variable in your deployment (or `.env`):
```env
NUXT_PUBLIC_LOFI_URL=https://cdn.yourdomain.com/audio/lofi-v1.m4a
```
When `NUXT_PUBLIC_LOFI_URL` is unset, Blinky automatically falls back to `/audio/lofi.m4a`.

## 6. Verify Byte-Range Streaming & Edge Cache
Run twice from your terminal (second request on the same edge PoP should return `HIT`):
```bash
curl -I -H "Range: bytes=0-65535" https://cdn.yourdomain.com/audio/lofi-v1.m4a
```
Confirm the response headers include:
- `HTTP/2 206`
- `accept-ranges: bytes`
- `cf-cache-status: HIT`
