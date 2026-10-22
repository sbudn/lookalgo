edges = [("A", "B", 1), ("B", "C", 2), ("A", "C", 3), ("C", "D", 4)]

def find(parent, x):
    while parent[x] != x:
        x = parent[x]
    return x

parent = {v: v for v in "ABCD"}
mst = []
for a, b, w in sorted(edges, key=lambda e: e[2]):
    ra, rb = find(parent, a), find(parent, b)
    if ra != rb:
        parent[ra] = rb
        mst.append((a, b, w))
print("Kruskal 选边：", mst)
print("总权值：", sum(w for _, _, w in mst))
