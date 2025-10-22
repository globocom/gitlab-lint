# Creating a New Rule

This guide walks through adding a new linting rule to `gitlab-lint`. We'll build a rule called `WithoutLicense` that checks whether projects have a license file.

## Understanding Rules

Rules in `gitlab-lint` implement the `Ruler` interface:

```go
type Ruler interface {
    Run(client *gitlab.Client, p *gitlab.Project) bool
    GetSlug() string
    GetLevel() string
}
```

The `Run` method contains your rule's logic and returns `true` when a project violates the rule. `GetSlug` provides a unique identifier, and `GetLevel` sets the severity.

## Writing the Rule

Create `rules/without_license.go`:

```go
// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

package rules

import "github.com/xanzy/go-gitlab"

type WithoutLicense struct {
    Description string `json:"description"`
    ID          string `json:"ruleId"`
    Level       string `json:"level"`
    Name        string `json:"name"`
}

func (w *WithoutLicense) Run(c *gitlab.Client, p *gitlab.Project) bool {
    return p.LicenseURL == ""
}

func (w *WithoutLicense) GetSlug() string {
    return "without-license"
}

func (w *WithoutLicense) GetLevel() string {
    return LevelWarning
}

func NewWithoutLicense() Ruler {
    w := &WithoutLicense{
        Name:        "Without License",
        Description: "Projects without a LICENSE file are not recommended.",
    }
    w.ID = w.GetSlug()
    w.Level = w.GetLevel()
    return w
}
```

The logic is straightforward - GitLab's API provides `LicenseURL` when a license exists, so we just check if it's empty.

## Adding Tests

Create `rules/without_license_test.go`:

```go
// Copyright (c) 2021, Marcelo Jorge Vieira
// Licensed under the BSD 3-Clause License

package rules

import (
    "testing"

    "github.com/stretchr/testify/assert"
    "github.com/xanzy/go-gitlab"
)

func TestWithoutLicense(t *testing.T) {
    tests := []struct {
        name    string
        project *gitlab.Project
        want    bool
    }{
        {
            name: "should return true if project does not have a license",
            project: &gitlab.Project{
                LicenseURL: "",
            },
            want: true,
        },
        {
            name: "should return false if project has a license",
            project: &gitlab.Project{
                LicenseURL: "https://opensource.org/licenses/BSD-3-Clause",
            },
            want: false,
        },
    }
    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            w := &WithoutLicense{}
            got := w.Run(nil, tt.project)
            assert.Equal(t, tt.want, got)
        })
    }
}
```

Run `make test` to verify everything works.

## Registering the Rule

Add your rule to `rules/my_registry.go`:

```go
func init() {
    MyRegistry.AddRule(NewEmptyRepository())
    MyRegistry.AddRule(NewGoVendorFolder())
    // ... other rules
    MyRegistry.AddRule(NewWithoutLicense())
}
```

## Testing It Out

Start the server with `make run-docker` and check the rules endpoint:

```bash
curl http://localhost:3000/api/v1/rules
```

You should see `without-license` in the response. That's it - your rule is now part of the system and will run on all projects during the next collection.

