# RealDev Landing Page

![TypeScript](https://img.shields.io/badge/TypeScript-5.1-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.18-000000?logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

Landing page for RealDev, a software development and IT staff augmentation company. Served with Express and TypeScript, with a contact form API ready to wire up to any email provider.

No React or other frontend framework — the page is plain HTML, CSS and vanilla JS, kept lightweight and fast to load. The server is a small Express app with Helmet (CSP configured) and compression enabled, so it's set up for production from the start.

<!-- Add screenshot here -->

## Features

- Hero section with a Swiper carousel (Development, Staff Augmentation, and a third slide)
- Services, Portfolio, Team and Contact sections
- Contact form posting to `/api/contact`
- Responsive layout with a mobile menu toggle
- Scroll-in animations using `IntersectionObserver` — no animation library
- Phone input mask
- Loading screen on page load

## Tech Stack

| Layer | Tech |
|---|---|
| Runtime | Node.js |
| Language | TypeScript |
| Server | Express 4 |
| Security | Helmet (CSP configured) |
| Performance | Compression middleware |
| Frontend | Vanilla HTML5, CSS3, JavaScript |
| Fonts | Google Fonts (Inter) |
| Icons | Font Awesome 6 |
| Carousel | Swiper 11 |

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install and run

```bash
# install dependencies
npm install

# copy the env file and adjust if needed
cp .env.example .env

# run in dev mode (ts-node + nodemon)
npm run dev

# or build and run the compiled output
npm run build
npm start
```

The app runs on `http://localhost:3000` by default.

## Environment Variables

See `.env.example`.

| Variable | Description | Default |
|---|---|---|
| `PORT` | Port the Express server listens on | `3000` |

## API

### `POST /api/contact`

Receives a contact form submission. Currently logs the payload to the console — email integration (SMTP/SendGrid) can be plugged in here.

**Request body**

```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "message": "string",
  "service": "string"
}
```

**Response**

```json
{
  "success": true,
  "message": "Mensagem enviada com sucesso! Entraremos em contato em breve."
}
```

On error, returns `500` with `{ "success": false, "message": "..." }`.

## Project Structure

```
landing-page/
├── public/
│   ├── index.html          # Single-page HTML
│   ├── css/
│   │   └── styles.css      # Custom CSS
│   ├── js/
│   │   └── main.js         # Vanilla JS
│   └── images/
│       └── logo.png
├── src/
│   └── server.ts           # Express server entry point
├── package.json
├── tsconfig.json
└── .gitignore
```

## License

MIT
