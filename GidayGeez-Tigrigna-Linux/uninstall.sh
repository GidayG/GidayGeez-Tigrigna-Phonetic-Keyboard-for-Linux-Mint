#!/bin/bash
echo "Uninstalling GidayGeez..."
rm -f ~/.m17n.d/ti-gidaygeez.mim
if command -v ibus >/dev/null 2>&1; then
    ibus restart || true
fi
echo "GidayGeez uninstalled."
