#!/bin/bash
set -e
echo "Installing GidayGeez Tigrigna Keyboard v2.1..."
mkdir -p ~/.m17n.d
mkdir -p ~/.config/fontconfig
cp ti-gidaygeez.mim ~/.m17n.d/
if [ -f fonts.conf ]; then
    cp fonts.conf ~/.config/fontconfig/fonts.conf
    fc-cache -fv >/dev/null 2>&1 || true
fi
if command -v ibus >/dev/null 2>&1; then
    ibus restart || true
fi
echo "GidayGeez v2.1 successfully installed!"
echo "To activate: Open Preferences -> Input Methods -> Add -> Tigrinya -> gidaygeez (m17n)"
