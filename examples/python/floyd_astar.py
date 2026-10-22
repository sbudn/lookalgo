INF = float("inf")
graph = {
    "A": {"B": 1, "C": 4},
    "B": {"C": 2, "D": 5},
    "C": {"D": 1},
    "D": {},
}
vertices = "ABCD"
dist = {u: {v: (0 if u == v else graph.get(u, {}).get(v, INF)) for v in vertices} for u in vertices}
for k in vertices:
    for i in vertices:
        for j in vertices:
            if dist[i][k] + dist[k][j] < dist[i][j]:
                dist[i][j] = dist[i][k] + dist[k][j]
print("A 到 D：", dist["A"]["D"])
print("全源距离矩阵：")
for i in vertices:
    print(" ", i, [dist[i][j] for j in vertices])
