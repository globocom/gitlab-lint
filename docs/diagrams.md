# Diagrams

Visual representations of how `gitlab-lint` is structured and how data flows through the system.

## System Architecture

![Architecture](diagrams/architecture.png)

This shows the main pieces and how they connect. The collector pulls from GitLab, runs rules, and stores results in MongoDB. The API reads from Mongo and serves data to clients.

## Collector Flow

![Collector Flow](diagrams/collector-flow.png)

Here's what happens when you run the collector. It authenticates, fetches projects in pages, spawns workers to process them in parallel, and saves everything to the database. Forks are skipped since they're usually duplicates of upstream projects.

## Rule Processing

![Rule Processing](diagrams/rule-processing.png)

This sequence diagram shows how rules get executed. For each project, the collector runs every registered rule. If a rule's `Run` method returns true (meaning the project violates that rule), a violation record goes into the database.

The nice thing about this design is you can add new rules without touching the collector code - just implement the interface and register it.

