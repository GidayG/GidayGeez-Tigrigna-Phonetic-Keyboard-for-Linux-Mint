#!/bin/bash
# GidayGeez Linux System-Wide Installer Script
# Installs GidayGeez input method for IBus / m17n on Ubuntu/Debian/Arch/Fedora

echo "======================================================"
echo "      Installing GidayGeez System Keyboard            "
echo "======================================================"

# Ensure ~/.m17n.d directory exists
mkdir -p ~/.m17n.d

# Copy .mim file to user's m17n input method directory
cp "$(dirname "$0")/ti-gidaygeez.mim" ~/.m17n.d/
echo "[✓] Copied ti-gidaygeez.mim to ~/.m17n.d/"

# Check if ibus-m17n is installed
if ! dpkg -l | grep -q ibus-m17n 2>/dev/null; then
    echo "[!] ibus-m17n package not detected. Installing via apt..."
    sudo apt update && sudo apt install -y ibus-m17n m17n-db || echo "[!] Please install ibus-m17n using your package manager."
fi

# Restart ibus daemon
if command -v ibus &> /dev/null; then
    ibus restart 2>/dev/null || true
    echo "[✓] Restarted IBus daemon."
fi

echo ""
echo "======================================================"
echo "  GidayGeez is now installed!"
echo "  To enable system-wide typing in all apps:"
echo "  1. Open Linux Settings -> Keyboard -> Input Sources"
echo "  2. Click '+' -> Select 'Other' -> Choose 'Tigrinya (gidaygeez)'"
echo "  3. Switch keyboard anytime using Super + Space!"
echo "======================================================"
