# Cosmic Furniture

An ecommerce furniture site built with Next.js 16, MySQL, Drizzle ORM and Tailwind CSS. The project includes a ready-to-run Docker Compose setup, but you can also point it at your own MySQL database and media server.

## Requirements

- Node.js 22+
- npm
- MySQL
- Docker and Docker Compose (optional, for local containers)

## Setup

Install dependencies:

```bash
npm install
```

Copy the example environment file and update it with your own values:

```bash
cp .env.example .env
```

You’ll need:

| Variable                       | What it’s for                                                     |
| ------------------------------ | ----------------------------------------------------------------- |
| `SITE_URL`                     | Public URL of the site, used for metadata and sitemap links       |
| `MEDIA_URL`                    | Server-side URL for the media server that hosts images and videos |
| `NEXT_PUBLIC_MEDIA_URL`        | Browser-side URL for images                                       |
| `NEXT_PUBLIC_MEDIA_PUBLIC_URL` | Browser-side URL for videos and public media                      |
| `DB_HOST`                      | Your MySQL hostname                                               |
| `DB_PORT`                      | MySQL port, usually `3306`                                        |
| `DB_USERNAME`                  | MySQL username                                                    |
| `DB_PASS`                      | MySQL password                                                    |
| `DB_NAME`                      | MySQL database name                                               |

The app expects a MySQL database with the expected tables already present. If you’re using your own existing database, just point the `DB_*` variables at it. For fresh setups, you can import your schema/seed SQL or use Drizzle with `MIGRATION_DATABASE_URL`.

The example values in `.env.example` are placeholders only. The media URLs must be reachable by both the Next.js server and the browser for images and videos to load.

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Run with Docker Compose

After filling in `.env`:

```bash
docker compose up --watch
```

This starts the Next.js app, a MySQL container and a media container. If you already have your own MySQL server, point the `DB_*` variables at it instead.

## Build and deploy notes

```bash
npm run build
npm start
```

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
