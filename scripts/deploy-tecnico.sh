#!/usr/bin/env bash
# Linux + curl, sha256sum, tar and flock. Run as the owner of the site's parent directory.
set -euo pipefail
umask 022

site=/aaa/bbb/ccc
url=https://github.com/Nigh/nigh.github.io/releases/latest/download
releases="${site}.releases"
mkdir -p -- "$releases"
exec 9<"$releases"
flock -n 9 || { echo '已有部署正在运行' >&2; exit 1; }

tmp=$(mktemp -d "$releases/.download.XXXXXXXX")
trap 'rm -rf -- "$tmp"' EXIT
curl -fsSL --retry 2 "$url/tecnico-cc.sha256" -o "$tmp/tecnico-cc.sha256"
read -r run filename < "$tmp/tecnico-cc.sha256"
[[ $run =~ ^[a-f0-9]{64}$ && $filename == tecnico-cc.tar.gz ]] || { echo '校验文件格式错误' >&2; exit 1; }
release="$releases/$run"
if [[ -L $site && $(readlink "$site") == "$release" && -s $site/index.html ]]; then
  echo "已部署最新版本 $run"
  exit 0
fi

if [[ ! -d $release ]]; then
  echo "下载 tecnico-cc $run"
  curl -fsSL --retry 2 "$url/tecnico-cc.tar.gz" -o "$tmp/tecnico-cc.tar.gz"
  (cd "$tmp" && printf '%s  tecnico-cc.tar.gz\n' "$run" | sha256sum -c -)
  mkdir "$tmp/site"
  tar --no-same-owner -xzf "$tmp/tecnico-cc.tar.gz" -C "$tmp/site"
  for file in index.html en/index.html robots.txt sitemap.xml; do
    [[ -s "$tmp/site/$file" ]] || { echo "制品缺少 $file" >&2; exit 1; }
  done
  [[ -d "$tmp/site/_astro" ]] && grep -q '粤ICP备2021113313号' "$tmp/site/index.html" ||
    { echo '制品缺少静态资源或备案号' >&2; exit 1; }
  chmod -R u=rwX,go=rX "$tmp/site"
  mv -T -- "$tmp/site" "$release"
fi

backup=
ln -s -- "$release" "$tmp/current"
if [[ -L $site ]]; then
  echo "原版本 $(readlink "$site")"
elif [[ -e $site ]]; then
  [[ -d $site && ! -e $site/.git ]] || { echo '目标必须是静态网站目录' >&2; exit 1; }
  if [[ -n $(ls -A -- "$site") && ! -s $site/index.html ]]; then
    echo '目标目录非空且没有 index.html，停止部署' >&2
    exit 1
  fi
  backup="$releases/original-${tmp##*.}"
  mv -T -- "$site" "$backup"
  echo "原目录已备份到 $backup"
fi
if ! mv -Tf -- "$tmp/current" "$site"; then
  if [[ -n ${backup:-} ]]; then mv -T -- "$backup" "$site"; fi
  exit 1
fi
echo "已部署 $site -> $release"
