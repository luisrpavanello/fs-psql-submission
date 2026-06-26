# Full Stack Open Relational Databases API

Backend project for the University of Helsinki Full Stack Open relational databases module. The application is a Node.js REST API backed by PostgreSQL and Sequelize, with database schema changes managed through migrations.

[![API Tests](https://github.com/luisrpavanello/fs-psql-submission/actions/workflows/test.yaml/badge.svg)](https://github.com/luisrpavanello/fs-psql-submission/actions/workflows/test.yaml)

## Overview

This project implements a blog and reading list API with user authentication, PostgreSQL persistence, server-side sessions, and automated integration tests. It extends the course starter application with the final chapter requirements: persistent sessions, logout, disabled users, reset support for tests, and GitHub Actions CI.

## Features

- REST API built with Express
- PostgreSQL database access through Sequelize
- Versioned database migrations with Umzug
- JWT authentication with server-side session validation
- Logout support that invalidates active sessions
- Disabled-user protection for authenticated actions
- Blog, author, user, and reading list endpoints
- Test database reset endpoint
- Node test runner integration tests
- GitHub Actions workflow with PostgreSQL service container

## Tech Stack

- Node.js
- Express
- PostgreSQL
- Sequelize
- Umzug
- JSON Web Tokens
- Node test runner
- GitHub Actions

## Requirements

- Node.js 22 or newer
- npm
- PostgreSQL

For local development, PostgreSQL can be run with Docker:

```bash
docker run --name fs-psql-test-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=test_db \
  -p 5432:5432 \
  -d postgres:17
```

If the container already exists, start it with:

```bash
docker start fs-psql-test-postgres
```

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file or provide the variables in the shell:

```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/test_db?sslmode=disable
TEST_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/test_db?sslmode=disable
SECRET=test_secret
PORT=3001
```

`TEST_DATABASE_URL` is used when running tests or CI. If it is not set, the application falls back to `DATABASE_URL`.

## Running the Application

```bash
DATABASE_URL='postgresql://postgres:postgres@localhost:5432/test_db?sslmode=disable' \
SECRET=test_secret \
PORT=3001 \
npm start
```

The application runs on:

```text
http://localhost:3001
```

A health check is available at:

```text
GET /
```

## Running Tests

Start the application in one terminal:

```bash
TEST_DATABASE_URL='postgresql://postgres:postgres@localhost:5432/test_db?sslmode=disable' \
SECRET=test_secret \
PORT=3001 \
npm start
```

Run the test suite in another terminal:

```bash
TEST_DATABASE_URL='postgresql://postgres:postgres@localhost:5432/test_db?sslmode=disable' \
SECRET=test_secret \
npm test
```

Expected result:

```text
34 tests
34 pass
0 fail
```

## API Endpoints

### Health

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Health check used by CI |

### Authentication

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/login` | Authenticates a user and creates a server-side session |
| DELETE | `/api/logout` | Removes active sessions for the authenticated user |

### Users

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/users` | Lists users and their related data |
| POST | `/api/users` | Creates a user |
| GET | `/api/users/:id` | Gets a user and reading list entries |
| GET | `/api/users/:id?read=true` | Filters reading list entries by read status |
| PUT | `/api/users/:username` | Enables or disables a user, admin only |

### Blogs

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/blogs` | Lists blogs |
| POST | `/api/blogs` | Creates a blog, authentication required |
| PUT | `/api/blogs/:id` | Updates blog likes |

### Authors

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/authors` | Returns aggregated blog and like counts by author |

### Reading Lists

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/readinglists` | Adds a blog to a user's reading list |
| PUT | `/api/readinglists/:id` | Updates read status, authentication required |

### Test Utilities

| Method | Path | Description |
| --- | --- | --- |
| POST | `/api/reset` | Clears test data from the database |

## Authentication Model

Login returns a JWT and stores that token in the `sessions` table. Authenticated routes validate both the token signature and the existence of the matching database session. Logging out removes active sessions for the user, so previously issued tokens stop working immediately.

Disabled users are also rejected by authenticated routes even if they still possess a previously issued token.

## Database Migrations

Migrations are executed automatically when the application starts. They create and evolve the schema for users, notes, teams, blogs, reading lists, and sessions.

To roll back the latest migration:

```bash
npm run migration:down
```

## CI

GitHub Actions runs the API test suite on every push and pull request to `main` or `master`. The workflow starts a PostgreSQL service container, installs dependencies with `npm ci`, starts the application, waits for the health check, and then runs the tests.

## Repository

Submission repository:

```text
https://github.com/luisrpavanello/fs-psql-submission
```
