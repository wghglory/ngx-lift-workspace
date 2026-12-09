#!/usr/bin/env bash
set -euo pipefail

repo="$GITHUB_REPOSITORY"
commit="$RELEASE_COMMIT"

published_version() {
  local project="$1" version latest
  version=$(gh api "repos/$repo/contents/libs/$project/package.json?ref=$commit" \
    -H 'Accept: application/vnd.github.raw+json' | jq -er .version)
  latest=$(npm view "$project@latest" version --registry=https://registry.npmjs.org/)
  if [[ "$latest" != "$version" ]]; then
    echo "::error::$project@$version is not npm latest ($latest)." >&2
    return 1
  fi
  printf '%s\n' "$version"
}

case "$RELEASE_PROJECTS" in
  all|ngx-lift,clr-lift)
    ngx_version=$(published_version ngx-lift)
    clr_version=$(published_version clr-lift)
    tag="v$ngx_version-clr-lift-$clr_version"
    title="ngx-lift $ngx_version / clr-lift $clr_version"
    ;;
  ngx-lift|clr-lift)
    version=$(published_version "$RELEASE_PROJECTS")
    tag="$RELEASE_PROJECTS@$version"
    title="$RELEASE_PROJECTS $version"
    ;;
  *)
    echo "::error::Unsupported release project selection."
    exit 1
    ;;
esac

if [[ -n "${RELEASE_TAG:-}" ]]; then
  case "$RELEASE_TAG:$RELEASE_PROJECTS" in
    v*:*|ngx-lift@*:ngx-lift|clr-lift@*:clr-lift) tag="$RELEASE_TAG" ;;
    *)
      echo "::error::Original tag does not match the selected projects."
      exit 1
      ;;
  esac
fi
git check-ref-format "refs/tags/$tag"
# matching-refs returns an empty list for a missing tag, without masking API failures.
tag_path=$(jq -nr --arg tag "$tag" '$tag | @uri')
tag_exists=$(gh api "repos/$repo/git/matching-refs/tags/$tag_path" |
  jq -r --arg ref "refs/tags/$tag" '.[] | select(.ref == $ref) | .ref')
release_args=(--repo "$repo" --target "$commit" --title "$title" --generate-notes --latest)
if [[ -n "$tag_exists" ]]; then
  tagged_commit=$(gh api "repos/$repo/commits/refs/tags/$tag_path" --jq .sha)
  if [[ "$tagged_commit" != "$commit" ]]; then
    echo "::error::Tag $tag points to $tagged_commit, not $commit."
    exit 1
  fi
  release_args+=(--verify-tag)
elif [[ -n "${RELEASE_TAG:-}" ]]; then
  echo "::error::Original tag $tag does not exist."
  exit 1
fi

if existing_title=$(gh release view "$tag" --repo "$repo" --json name --jq .name 2>/dev/null); then
  if [[ "$existing_title" != "$title" ]]; then
    echo "::error::Existing release $tag is named '$existing_title', not '$title'."
    exit 1
  fi
  echo "GitHub release $tag already records $title."
else
  gh release create "$tag" "${release_args[@]}"
fi
