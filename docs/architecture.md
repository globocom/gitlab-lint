# Architecture

## How It Works

`gitlab-lint` has two main parts: a collector that gathers data from GitLab and runs linting rules, and an API that serves that data.

## Components

### Collector

The collector connects to your GitLab instance, fetches all projects, and runs each registered rule against them. When a rule fails for a project, that violation gets stored in MongoDB. 

It's designed to run periodically - you might set up a cron job to run it nightly, for example. This keeps your linting data fresh without manual intervention.

### API

The API is a straightforward REST service built with Echo. It reads from MongoDB and exposes endpoints for querying projects, rules, and statistics. The frontend (or any HTTP client) can consume these endpoints to display linting results.

### Rules System

Rules are the core of the linting logic. Each rule is a Go struct implementing the `Ruler` interface, which makes the system easy to extend. Want to check for something new? Just write a struct with a `Run` method and register it.

The registry pattern means the collector doesn't need to know about individual rules - it just iterates through whatever's registered and runs them all.

### Database

We use MongoDB for storage. The database layer provides a clean abstraction over Mongo operations, so the collector and API don't deal with database specifics directly.

## Data Flow

When the collector runs, it:

1. Authenticates with GitLab
2. Fetches all projects (paginated)
3. Spawns worker goroutines to process projects in parallel
4. For each non-fork project, runs all registered rules
5. Stores violations in MongoDB
6. Saves statistics about the run

The API then reads this data and serves it through REST endpoints. Simple and effective.

See [diagrams](./diagrams.md) for visual representations of these flows.

