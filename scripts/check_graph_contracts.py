"""Cross-check the three standalone examples and the final campus exercise."""
import contextlib
import io
import runpy
from pathlib import Path

root = Path(__file__).resolve().parent.parent / "examples" / "python"
with contextlib.redirect_stdout(io.StringIO()):
    basics = runpy.run_path(str(root / "graph_basics.py"))
    breadth = runpy.run_path(str(root / "graph_bfs.py"))
    depth = runpy.run_path(str(root / "graph_dfs.py"))
assert basics["graph"] == breadth["graph"] == depth["graph"]
campus = {"S": ["A", "B"], "A": ["S", "C"], "B": ["S", "C"], "C": ["A", "B", "T"], "T": ["C"], "X": []}
assert basics["edge_count"](campus) == 5
order, distances = breadth["bfs_with_distances"](campus, "S")
assert order == ["S", "A", "B", "C", "T"] and distances["T"] == 3
assert depth["dfs"](campus, "S") == ["S", "A", "C", "B", "T"]
for graph in (basics["graph"], campus):
    for start in graph:
        a, b = breadth["bfs"](graph, start), depth["dfs"](graph, start)
        assert set(a) == set(b) and len(a) == len(set(a)) and len(b) == len(set(b))
print("Graph contracts and campus exercise passed.")
