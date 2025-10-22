# API Examples

Here are some common ways to interact with the `gitlab-lint` API using `curl`.

## Rules

Get all available rules:

```bash
curl http://localhost:3000/api/v1/rules
```

Get details about a specific rule and which projects violate it:

```bash
curl http://localhost:3000/api/v1/rules/without-readme
```

## Projects

List all analyzed projects:

```bash
curl http://localhost:3000/api/v1/projects
```

Search for projects by name:

```bash
curl http://localhost:3000/api/v1/projects?q=my-project
```

Get a specific project with all its violations:

```bash
curl http://localhost:3000/api/v1/projects/123
```

## Levels

See all severity levels:

```bash
curl http://localhost:3000/api/v1/levels
```

## Statistics

Get overall statistics:

```bash
curl http://localhost:3000/api/v1/stats
```

This shows total projects analyzed, violations by severity level, and other metrics from the last collector run.

