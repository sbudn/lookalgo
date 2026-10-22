graph = {
    "A": {"B": 1, "C": 3},
    "B": {"A": 1, "C": 2, "D": 5},
    "C": {"A": 3, "B": 2, "D": 4},
    "D": {"B": 5, "C": 4},
}
in_tree = {"A"}
mst = []
while len(in_tree) < len(graph):
    best = None
    for u in in_tree:
        for v, w in graph[u].items():
            if v not in in_tree and (best is None or w < best[2]):
                best = (u, v, w)
    mst.append(best)
    in_tree.add(best[1])
print("Prim 选边：", mst)
print("总权值：", sum(e[2] for e in mst))
