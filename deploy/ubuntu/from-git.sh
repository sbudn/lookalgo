#!/usr/bin/env bash
set -Eeuo pipefail
umask 022

# Run from a Git checkout after git pull --ff-only.
source_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd -P)"
if ! command -v git >/dev/null 2>&1; then
  printf 'Install Git before deploying from a repository.\n' >&2
  exit 1
fi
repository_root="$(git -C "$source_dir" rev-parse --show-toplevel)"
if [[ "$(cd -- "$repository_root" && pwd -P)" != "$source_dir" ]]; then
  printf 'Run this script from the project Git checkout.\n' >&2
  exit 1
fi
if ! git -C "$source_dir" diff --quiet || ! git -C "$source_dir" diff --cached --quiet; then
  printf 'Tracked files have local changes. Commit them before deploying.\n' >&2
  exit 1
fi

commit="$(git -C "$source_dir" rev-parse --verify HEAD)"
git_temp_root="$(cd -- /tmp && pwd -P)"
git_source_dir="$(mktemp -d "$git_temp_root/algo-path-git.XXXXXX")"
git_source_dir="$(cd -- "$git_source_dir" && pwd -P)"
if [[ "$git_source_dir" != "$git_temp_root"/algo-path-git.* ]]; then
  printf 'Unexpected deployment export directory.\n' >&2
  exit 1
fi
trap 'rm -rf -- "$git_source_dir"' EXIT
git -C "$source_dir" archive --format=tar "$commit" | tar -xf - -C "$git_source_dir"
if [[ ! -f "$git_source_dir/deploy/ubuntu/install.sh" ]]; then
  printf 'Commit deploy/ubuntu/install.sh before publishing the repository.\n' >&2
  exit 1
fi
printf '%s\n' "$commit" > "$git_source_dir/DEPLOYED_GIT_COMMIT"
printf 'Deploying Git revision: %s\n' "$commit"
bash "$git_source_dir/deploy/ubuntu/install.sh"
