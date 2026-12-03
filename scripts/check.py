"""Contrôles exécutés par les contributeurs et par la CI."""
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main():
    lint = [shutil.which("ruff")] if shutil.which("ruff") else [sys.executable, "-m", "ruff"]
    for command in (
        [*lint, "check", "--select", "E9,F", "."],
        [sys.executable, "scripts/build_handbook.py", "--check"],
        ["node", "--check", "web/sky.js"],
        ["node", "--check", "web/i18n.js"],
        ["node", "tests/annotations.test.mjs"],
        [sys.executable, "-m", "unittest", "discover", "-s", "tests", "-v"],
    ):
        subprocess.run(command, cwd=ROOT, check=True)


if __name__ == "__main__":
    main()
