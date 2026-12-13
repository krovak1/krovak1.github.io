#!/usr/bin/env python3
"""Spouštěč Python aplikací ve Flatpaku: nastaví desktopFileName (ikona v liště
na Waylandu) a spustí skript aplikace jako __main__."""
import os
import runpy
import sys

target = sys.argv[1]
sys.argv = [target] + sys.argv[2:]
sys.path.insert(0, os.path.dirname(target))
try:
    from PyQt6.QtGui import QGuiApplication
    QGuiApplication.setDesktopFileName(os.environ.get("FLATPAK_ID", ""))
except Exception:
    pass
runpy.run_path(target, run_name="__main__")
