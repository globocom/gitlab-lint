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

