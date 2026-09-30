# ByteSpace

![ByteSpace hero](public/hero.png)

ByteSpace is a modern learning platform for discovering courses, exploring lessons, and connecting learners with creators. It is built with Next.js, React, TypeScript, and Tailwind CSS.

## Live Demo

The project is not deployed yet.

**Live URL:** <a href="https://byte-space-phi.vercel.app" target="_blank">https://byte-space-phi.vercel.app</a>

Replace the placeholder above with the production URL after deploying the project. The repository is available at <a href="https://github.com/AbuRahat889/ByteSpace" target="_blank">github.com/AbuRahat889/ByteSpace</a>.

## Features

- Responsive landing page with course discovery sections
- Course catalog and individual course detail pages
- Course descriptions, modules, reviews, ratings, and progress information
- Sign-in and sign-up screens
- Responsive layouts for desktop, tablet, and mobile devices
- Local image assets served from the `public` directory

## Tech Stack

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19
- TypeScript
- Tailwind CSS
- ESLint
- npm

## Requirements

Install the following before starting:

- Node.js 20.9 or newer
- npm 10 or newer
- Git

Check your installed versions:

```bash
node --version
npm --version
git --version
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/AbuRahat889/ByteSpace.git
cd ByteSpace
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

The current project does not require any environment variables for the basic local experience. If environment variables are added later, create a `.env.local` file in the project root and add them there.

Never commit secrets or production credentials to the repository.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run lint` | Runs ESLint against the `src` directory |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server on port `3000` |

## Production Run

Build the application and start the production server:

```bash
npm run build
npm run start
```

Then open [http://localhost:3000](http://localhost:3000).

## Main Routes

| Route | Description |
| --- | --- |
| `/` | ByteSpace home page |
| `/courses` | Course discovery page |
| `/courses/[id]` | Course details page |
| `/sign-in` | Sign-in page |
| `/sign-up` | Sign-up page |

## Project Structure

```text
public/                  Static assets, including the hero image
src/app/                 Next.js routes and layouts
src/components/          Reusable UI and feature components
src/constants/           Course and testimonial data
src/lib/                 Shared utility functions
src/types/               Shared TypeScript types
```

## Deployment

The easiest deployment option is [Vercel](https://vercel.com/):

1. Import the GitHub repository into Vercel.
2. Keep the framework preset set to **Next.js**.
3. Use `npm run build` as the build command if Vercel does not detect it automatically.
4. Deploy the project.
5. Replace the placeholder in the **Live Demo** section with the generated production URL.

## License

No license has been specified for this project yet.
