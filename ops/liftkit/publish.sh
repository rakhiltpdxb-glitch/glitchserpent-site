#!/usr/bin/env bash
# Run as the existing deployment user from the unpacked release directory.
set -euo pipefail
revision=$1
[[ $revision =~ ^[a-f0-9]{40}$ ]]
export LIFTKIT_IMAGE=liftkit:${revision}
compose=(docker compose -f ops/liftkit/compose.yaml)
"${compose[@]}" config -q
docker build --build-arg ARTIFACT_SOURCE=prebuilt -t "$LIFTKIT_IMAGE" .
bash ops/liftkit/smoke.sh "$LIFTKIT_IMAGE"
"${compose[@]}" pull https

# Retain the previous service for rollback. Never remove its data or stop unrelated containers.
old_app=$("${compose[@]}" ps -q app)
previous=""
legacy=""
if [[ -n $old_app ]]; then
  previous=$(docker inspect -f '{{.Config.Image}}' "$old_app")
elif [[ $(docker inspect --type container -f '{{.State.Running}} {{.Config.Image}}' web-app 2>/dev/null || true) == "true glitchserpent-site" ]]; then
  legacy=web-app
fi
rollback() {
  echo "Release failed. Restoring the previous service." >&2
  if [[ -n $previous ]]; then
    LIFTKIT_IMAGE="$previous" "${compose[@]}" up -d --wait --wait-timeout 90
  else
    "${compose[@]}" down
    if [[ -n $legacy ]]; then docker start "$legacy"; fi
  fi
}
if [[ -n $legacy ]]; then docker stop "$legacy"; fi
trap rollback ERR
"${compose[@]}" up -d --wait --wait-timeout 90
# Check TLS and routing on the actual host. Allow time for first certificate issuance.
curl --fail --silent --show-error --retry 20 --retry-delay 5 --retry-all-errors --max-time 10 \
  --resolve glitchserpent.com:443:127.0.0.1 https://glitchserpent.com/api/health | grep -q '"service":"liftkit"'
trap - ERR
ln -sfn "$PWD" "$HOME/liftkit/current"
