#!/usr/bin/env bash
set -euo pipefail

# CI uses GitHub-hosted Linux x86-64 runners.
tool=${1:?Choose actionlint, gitleaks or trivy}
case "$tool" in
  actionlint)
    asset=rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_amd64.tar.gz
    digest=8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8
    ;;
  gitleaks)
    asset=gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz
    digest=551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb
    ;;
  trivy)
    asset=aquasecurity/trivy/releases/download/v0.77.0/trivy_0.77.0_Linux-64bit.tar.gz
    digest=c9504e6ff8184b91e8e7266c84ad8538f76347f1e5488e07cb083855883cd9a6
    ;;
  *) exit 2 ;;
esac
dest=${RUNNER_TEMP:?}/portal-tools
mkdir -p "$dest"
cd "$dest"
curl --fail --silent --show-error --location --retry 4 --proto '=https' "https://github.com/$asset" -o "$tool.tar.gz"
echo "$digest  $tool.tar.gz" | sha256sum -c -
tar -xzf "$tool.tar.gz" "$tool"
echo "$dest" >> "${GITHUB_PATH:?}"
