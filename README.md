# Compressio

Image Compressor API - Upload an image, get a compressed version.

**Author:** Sayed Abdul Karim

## Tech Stack

- **Fastify** - Web framework
- **Sharp** - Image processing
- **Node.js** - Runtime

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/compress` | Compress an image |
| POST | `/api/convert` | Convert image format |

## Compress

```bash
curl -X POST -F "image=@photo.jpg" "http://localhost:3000/api/compress?quality=60&width=800" --output compressed.jpg
```

**Params:** `quality` (1-100), `width` (optional), `height` (optional)

## Convert

```bash
curl -X POST -F "image=@photo.png" "http://localhost:3000/api/convert?format=webp&quality=80" --output converted.webp
```

**Params:** `format` (jpeg/png/webp/avif), `quality` (1-100)

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the web UI.

## Deploy (Railway)

Connect your GitHub repo to Railway - auto-deploys on push. No Docker needed.
