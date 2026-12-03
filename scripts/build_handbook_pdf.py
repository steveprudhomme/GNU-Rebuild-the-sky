"""Compatibility entry point for building the handbook PDF with DITA-OT and FOP."""

import sys
from build_handbook import main

if __name__ == "__main__":
    sys.argv[1:1] = ["--format", "pdf"]
    sys.exit(main())
