#!/bin/sh
# Renders each HTML file in this folder to a 1200x630 PNG.
cd "$(dirname "$0")" || exit 1
profile=$(mktemp -d)
for f in *.html; do
	google-chrome --headless=new --user-data-dir="$profile" --hide-scrollbars --force-device-scale-factor=1 \
		--window-size=1200,630 --screenshot="$PWD/${f%.html}.png" "file://$PWD/$f" 2>/dev/null
done
rm -rf "$profile"
