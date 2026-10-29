#!/usr/bin/env bash
set -Eeuo pipefail
umask 022

# Run from an extracted source archive. The app stays on 127.0.0.1:3010.
if [[ ${EUID} -ne 0 ]]; then
  printf 'Run this installer using sudo bash deploy/ubuntu/install.sh\n' >&2
  exit 1
fi
source_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd -P)"
app_base=/opt/algo-path
app_user=algo-path
bun_bin="$app_base/runtime/bin/bun"
service_path=/etc/systemd/system/algo-path.service
current_link="$app_base/current"
shared_dir="$app_base/shared"
shared_env="$shared_dir/.env.production"
previous_release=''

. /etc/os-release
if [[ ${ID} != ubuntu ]]; then
  printf 'This installer targets Ubuntu 22.04/24.04.\n' >&2
  exit 1
fi
if [[ ! -f "$source_dir/package.json" || ! -f "$source_dir/bun.lock" || ! -f "$source_dir/.env.example" ]]; then
  printf 'Source archive is incomplete.\n' >&2
  exit 1
fi
if [[ -e "$current_link" && ! -L "$current_link" ]]; then
  printf '%s exists and is not a symlink; refusing to replace it.\n' "$current_link" >&2
  exit 1
fi
if [[ -e "$service_path" ]] && ! grep -qxF '# Managed by algo-path deployment' "$service_path"; then
  printf '%s belongs to another setup; inspect it before installing.\n' "$service_path" >&2
  exit 1
fi
if [[ -L "$current_link" ]]; then
  previous_release="$(readlink -f -- "$current_link")"
fi

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y --no-install-recommends ca-certificates curl unzip
install -d -m 0755 "$app_base" "$app_base/releases"
if ! id "$app_user" >/dev/null 2>&1; then
  useradd --system --user-group --home-dir "$app_base" --shell /usr/sbin/nologin "$app_user"
fi
install -d -o root -g "$app_user" -m 0750 "$shared_dir"
if [[ ! -e "$shared_env" && ! -L "$shared_env" ]]; then
  install -o root -g "$app_user" -m 0640 "$source_dir/.env.example" "$shared_env"
  printf 'Created %s from .env.example.\n' "$shared_env"
  printf 'Set SITE_URL for this deployment, review contact/ICP settings, then rerun this installer.\n' >&2
  exit 1
fi
if [[ -L "$shared_env" || ! -f "$shared_env" ]]; then
  printf 'Expected a regular environment file: %s\n' "$shared_env" >&2
  exit 1
fi
chown "root:$app_user" "$shared_env"
chmod 0640 "$shared_env"
install -d -o "$app_user" -g "$app_user" -m 0755 "$app_base/runtime" "$app_base/runtime/bin"

if [[ ! -x "$bun_bin" ]] || [[ "$("$bun_bin" --version)" != 1.4.0 ]]; then
  if [[ "$(uname -m)" == x86_64 ]]; then
    # Bun's official npm package avoids slow GitHub release downloads on ECS.
    runtime_archive="$(mktemp "$app_base/runtime/bun-linux-x64.XXXXXX.tgz")"
    curl --fail --show-error --silent --location --retry 2 \
      --connect-timeout 15 --max-time 180 \
      https://registry.npmjs.org/@oven/bun-linux-x64/-/bun-linux-x64-1.4.0.tgz \
      -o "$runtime_archive"
    printf '%s  %s\n' \
      '0eee38cde6ed3d726e8ef30b9ad231110eb290e858b7b2ff43e6081959be632f8f8ff7e93a7abad208302292a9fe918015b6073624eb0372538ee67d3136d922' \
      "$runtime_archive" | sha512sum -c -
    tar -xOzf "$runtime_archive" package/bin/bun > "$runtime_archive.bin"
    install -o "$app_user" -g "$app_user" -m 0755 "$runtime_archive.bin" "$bun_bin"
    rm -f -- "$runtime_archive" "$runtime_archive.bin"
  else
    curl --fail --show-error --silent --location --retry 3 \
      --connect-timeout 15 --max-time 60 \
      https://bun.com/install -o "$app_base/runtime/install-bun.sh"
    chown "$app_user:$app_user" "$app_base/runtime/install-bun.sh"
    (
      cd -- "$app_base/runtime"
      runuser -u "$app_user" -- env BUN_INSTALL="$app_base/runtime" \
        bash "$app_base/runtime/install-bun.sh" bun-v1.4.0
    )
  fi
  if [[ "$("$bun_bin" --version)" != 1.4.0 ]]; then
    printf 'Expected Bun 1.4.0 after installation.\n' >&2
    exit 1
  fi
fi

# A 2 GiB machine may need swap while compiling the MDX lessons.
# This dedicated swap file is enabled for this boot; /etc/fstab is untouched.
memory_kib="$(awk '/^MemTotal:/ {print $2}' /proc/meminfo)"
swap_kib="$(awk '/^SwapTotal:/ {print $2}' /proc/meminfo)"
if (( memory_kib < 3145728 && swap_kib < 1048576 )); then
  swap_file="$app_base/build.swap"
  if [[ ! -e "$swap_file" && ! -L "$swap_file" ]]; then
    free_kib="$(df -Pk "$app_base" | awk 'END {print $4}')"
    if (( free_kib < 4194304 )); then
      printf 'Not enough free disk for build swap; free at least 4 GiB.\n' >&2
      exit 1
    fi
    (umask 077; fallocate -l 2G "$swap_file")
    chmod 0600 "$swap_file"
    mkswap "$swap_file"
  fi
  if [[ -L "$swap_file" || ! -f "$swap_file" || "$(stat -c %U "$swap_file")" != root ]]; then
    printf 'Unexpected swap file; inspect %s before continuing.\n' "$swap_file" >&2
    exit 1
  fi
  chmod 0600 "$swap_file"
  swapon "$swap_file"
fi

release_dir="$(mktemp -d "$app_base/releases/$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX")"
cp -a "$source_dir/." "$release_dir/"
chown -R "$app_user:$app_user" "$release_dir"
ln -s -- "$shared_env" "$release_dir/.env.production.local"
(
  cd -- "$release_dir"
  runuser -u "$app_user" -- env PATH="$app_base/runtime/bin:$PATH" \
    BUN_INSTALL_CACHE_DIR="$app_base/runtime/install/cache" \
    "$bun_bin" install --frozen-lockfile
  runuser -u "$app_user" -- env PATH="$app_base/runtime/bin:$PATH" \
    BUN_INSTALL_CACHE_DIR="$app_base/runtime/install/cache" \
    NEXT_TELEMETRY_DISABLED=1 "$bun_bin" --env-file="$shared_env" run build
)

install -o root -g root -m 0644 "$source_dir/deploy/ubuntu/algo-path.service" "$service_path"
ln -s -- "$release_dir" "$release_dir.link"
mv -Tf -- "$release_dir.link" "$current_link"
systemctl daemon-reload
systemctl enable algo-path.service
healthy=false
if systemctl restart algo-path.service; then
  for attempt in {1..30}; do
    if systemctl is-active --quiet algo-path.service && \
      curl --fail --silent --max-time 3 http://127.0.0.1:3010/zh-CN >/dev/null; then
      healthy=true
      break
    fi
    sleep 2
  done
fi
if [[ "$healthy" != true ]]; then
  journalctl -u algo-path.service -n 40 --no-pager >&2
  if [[ -n "$previous_release" && -d "$previous_release" ]]; then
    ln -s -- "$previous_release" "$release_dir.rollback"
    mv -Tf -- "$release_dir.rollback" "$current_link"
    systemctl restart algo-path.service
    printf 'Health check failed; restored previous release.\n' >&2
  else
    systemctl stop algo-path.service
    printf 'Health check failed; stopped the new service.\n' >&2
  fi
  exit 1
fi
printf '\nDeployment ready: %s\nPreview: http://127.0.0.1:3010/zh-CN\n' "$release_dir"
printf 'Use an SSH tunnel to preview it from your own computer.\n'
