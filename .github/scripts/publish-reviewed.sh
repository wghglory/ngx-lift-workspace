#!/usr/bin/env bash
set -euo pipefail
registry=https://registry.npmjs.org/
published_projects=""
# PROJECTS lists ngx-lift before its dependent clr-lift.
IFS=, read -ra projects <<< "$PROJECTS"
for project in "${projects[@]}"; do
  version=$(jq -er .version "libs/$project/package.json")
  # A successful Nx run can be a no-op. Check exact version existence, not just the dist-tag.
  versions=$(npm view "$project" versions --json --registry="$registry")
  exists=$(jq -r --arg version "$version" 'if type == "array" then index($version) != null else error("Expected npm versions array") end' <<< "$versions")
  pnpm nx release publish --projects="$project" --registry="$registry"
  if [[ "$exists" == false ]]; then
    published_projects="${published_projects:+$published_projects,}$project"
  fi
done
echo "commit=$(git rev-parse HEAD)" >> "$GITHUB_OUTPUT"
echo "projects=$published_projects" >> "$GITHUB_OUTPUT"
if [[ -z "$published_projects" ]]; then
  echo "No new versions published. For a missing GitHub Release, backfill the original published commit."
fi
