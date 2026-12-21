# PsyConnect

PsyConnect is a web application that helps users find verified
psychologists, explore their professional profiles, save favorite
specialists, and book therapy sessions online.

## Live Demo

[View PsyConnect on Vercel](https://psyconnect-nine.vercel.app/)

## Features

- Landing page with platform information and statistics.
- Psychologists catalog with detailed specialist profiles.
- Filtering by specialization, therapeutic approach, and session price.
- Pagination with incremental loading.
- Expandable psychologist cards with client reviews.
- User registration and authentication.
- Cookie-based authentication and session restoration.
- Protected favorites page.
- Adding and removing favorite psychologists.
- Session booking with form validation and confirmation.
- Custom toast notifications.
- Animated skeleton loaders.
- Empty states and custom error pages.

## Tech Stack

| Technology       | Purpose                               |
| ---------------- | ------------------------------------- |
| Next.js 15       | React framework and App Router        |
| React            | User interface                        |
| TypeScript       | Static typing                         |
| CSS Modules      | Component styling                     |
| Modern Normalize | Browser style normalization           |
| Zustand          | Global state management               |
| TanStack Query   | Server state, caching, and pagination |
| Axios            | HTTP requests                         |
| Formik           | Form management                       |
| Yup              | Form validation                       |
| Tabler Icons     | Interface icons                       |
| React Hot Toast  | Toast notifications                   |
| ESLint           | Code quality                          |
| Prettier         | Code formatting                       |

## Project Structure

```text
src/
├── app/          # Application routes and layouts
├── components/   # Reusable UI components
├── constants/    # Application constants and filter options
├── hooks/        # Custom React hooks
├── lib/          # API, validation, and utility functions
├── providers/    # Application context providers
├── stores/       # Zustand stores
├── styles/       # Shared styles and design tokens
└── types/        # TypeScript interfaces and types
```

## Application Routes

| Route          | Description            | Access  |
| -------------- | ---------------------- | ------- |
| /              | Home page              | Public  |
| /psychologists | Psychologists catalog  | Public  |
| /favorites     | Favorite psychologists | Private |

## Getting Started

### Prerequisites

- Node.js 22 LTS
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Evgeshka38/psyconnect.git
cd psyconnect
```

Install dependencies:

```bash
npm ci
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=https://psy-connect.b.goit.study/api
```

### Development

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| npm run dev       | Start development server |
| npm run build     | Create production build  |
| npm run start     | Start production server  |
| npm run lint      | Check code quality       |
| npm run typecheck | Run TypeScript checks    |
| npm run format    | Format source code       |

## API Documentation

The application integrates with the PsyConnect REST API.

Base URL:

https://psy-connect.b.goit.study/api

Swagger documentation:

https://psy-connect.b.goit.study/api-docs

Authentication uses HTTP-only cookies. Axios requests are
configured to include credentials.

## Deployment

The application can be deployed to Vercel.

Configure the `NEXT_PUBLIC_API_URL` environment variable in the
Vercel project settings before deployment.

## Author

Evgeshka38

[GitHub Profile](https://github.com/Evgeshka38)

---

Developed as part of the GoIT Full Stack Developer program.
