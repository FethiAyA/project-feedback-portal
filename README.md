# Project Feedback Portal

A full-stack feedback management platform built with Next.js, TypeScript, Prisma and PostgreSQL.

## Features

- Create projects
- View projects
- Submit feedback
- Upvote feedback
- Prevent duplicate votes
- Search feedback
- Input validation
- Error handling

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- PostgreSQL
- Prisma ORM
- Tailwind CSS

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd project-feedback-portal
```

Install dependencies:

```bash
npm install
```

Create a .env file:

```env
DATABASE_URL="your_postgresql_connection_string"
```

Generate Prisma client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate deploy
```

Start development server:

```bash
npm run dev
```

Open:

http://localhost:3000

## Build

```bash
npm run build
```

## Author
FETHI AYA
## Architectural Decisions

### Next.js App Router

The application uses the Next.js App Router to leverage server-side rendering and server components.

### PostgreSQL + Prisma

PostgreSQL was chosen as the relational database and Prisma as the ORM for type-safe database access and easier schema management.

### Separation of Concerns

- API routes handle business logic and database operations.
- Pages are responsible for UI rendering.
- Prisma Client is centralized in a dedicated module.

### Validation and Error Handling

Input validation is performed before database operations.
Errors are handled using try/catch blocks and meaningful HTTP status codes.

### Feedback Voting

A duplicate vote prevention mechanism was implemented to ensure one vote per feedback item.