"""Compile and execute each checked-in Python teaching example."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
EXAMPLES = ROOT / "examples" / "python"
REGISTRY = ROOT / "examples" / "registry.json"


def main() -> int:
    registry = json.loads(REGISTRY.read_text(encoding="utf-8"))
    files = sorted(EXAMPLES.glob("*.py"))
    registered = set(registry.values())
    missing = sorted(registered - {file.name for file in files})
    if missing:
        print(f"registry references missing examples: {', '.join(missing)}", file=sys.stderr)
        return 1

    for file in files:
        source = file.read_text(encoding="utf-8")
        try:
            compile(source, str(file), "exec")
        except SyntaxError as error:
            print(f"{file.relative_to(ROOT)}: {error}", file=sys.stderr)
            return 1
        result = subprocess.run([sys.executable, str(file)], cwd=ROOT, text=True, capture_output=True, check=False)
        if result.returncode:
            print(f"{file.relative_to(ROOT)} failed:\n{result.stderr or result.stdout}", file=sys.stderr)
            return result.returncode

    print(f"Python examples passed: {len(files)} files.")
    result = subprocess.run([sys.executable, str(ROOT / "scripts" / "check_graph_contracts.py")], cwd=ROOT, check=False)
    if result.returncode:
        return result.returncode
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
