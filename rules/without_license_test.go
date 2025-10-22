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

