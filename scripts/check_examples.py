"""Validate and execute the multilanguage teaching examples.

Registry schema (examples/registry.json):
    codeId -> { title: str, langs: { lang: relative path under examples/ } }

Python files are compiled and executed. C files require existence + non-empty
content; when a local C compiler is available they are additionally compiled
(but not run). Compilation failures never block the content pipeline silently:
they are reported like any other error.
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
EXAMPLES = ROOT / "examples"
REGISTRY = EXAMPLES / "registry.json"

C_COMPILER_CANDIDATES = ("gcc", "clang", "cc")


def compile_python(source: bytes | None = None, *, filename: str = "<string>") -> None:
    """Kept for API compatibility; not used directly here."""
    compile(source or "", filename, "exec")


def main() -> int:
    try:
        registry = json.loads(REGISTRY.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        print(f"examples/registry.json: {error}", file=sys.stderr)
        return 1

    if not isinstance(registry, dict):
        print("examples/registry.json: top level must be an object.", file=sys.stderr)
        return 1

    python_files: set[Path] = set()
    c_files: set[Path] = set()

    for code_id, entry in registry.items():
        langs = entry.get("langs") if isinstance(entry, dict) else None
        if not isinstance(langs, dict) or not langs:
            print(f"registry entry {code_id}: must contain a non-empty langs mapping.", file=sys.stderr)
            return 1
        for lang, relative_path in langs.items():
            path = EXAMPLES / relative_path
            if not path.is_file():
                print(f"registry entry {code_id}: missing {lang} example {relative_path}", file=sys.stderr)
                return 1
            if lang == "python":
                python_files.add(path)
            elif lang == "c":
                c_files.add(path)

    for file in sorted(python_files):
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

    compiler = next((name for name in C_COMPILER_CANDIDATES if shutil.which(name)), None)
    for file in sorted(c_files):
        if not file.read_text(encoding="utf-8").strip():
            print(f"{file.relative_to(ROOT)}: C example is empty.", file=sys.stderr)
            return 1
        if compiler is None:
            # No local compiler: downgrade to existence + non-empty check.
            continue
        with tempfile.TemporaryDirectory() as tmp:
            output = Path(tmp) / "a.out"
            result = subprocess.run(
                [compiler, "-std=c99", str(file), "-o", str(output), "-lm"],
                cwd=ROOT, text=True, capture_output=True, check=False,
            )
            if result.returncode:
                print(f"{file.relative_to(ROOT)} failed to compile:\n{result.stderr}", file=sys.stderr)
                return 1

    print(
        f"Examples passed: {len(python_files)} python executed, "
        f"{len(c_files)} c checked ({'compiled with ' + compiler if compiler else 'existence-only'})."
    )
    result = subprocess.run([sys.executable, str(ROOT / "scripts" / "check_graph_contracts.py")], cwd=ROOT, check=False)
    if result.returncode:
        return result.returncode
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
