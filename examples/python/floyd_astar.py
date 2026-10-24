INF=float("inf")

def floyd_warshall(graph):
    vertices=list(graph)
    if any(v not in graph for edges in graph.values() for v in edges):raise ValueError("edge endpoint missing")
    dist={u:{v:(0 if u==v else INF) for v in vertices} for u in vertices}
    next_hop={u:{v:None for v in vertices} for u in vertices}
    for u in vertices:
        for v,w in graph[u].items():
            if w<dist[u][v]:dist[u][v]=w;next_hop[u][v]=v
    for k in vertices:
        for i in vertices:
            if dist[i][k]==INF:continue
            for j in vertices:
                if dist[k][j]!=INF and dist[i][k]+dist[k][j]<dist[i][j]:
                    dist[i][j]=dist[i][k]+dist[k][j];next_hop[i][j]=next_hop[i][k]
    if any(dist[v][v]<0 for v in vertices):raise ValueError("negative cycle: full matrix result rejected")
    return dist,next_hop

def restore_path(next_hop,start,goal):
    if start not in next_hop or goal not in next_hop:return []
    if start==goal:return [start]
    if next_hop[start][goal] is None:return []
    path=[start]
    while start!=goal:
        start=next_hop[start][goal]
        if start is None or len(path)>len(next_hop):raise ValueError("invalid next-hop table")
        path.append(start)
    return path

graph={"A":{"B":1,"C":4},"B":{"C":2,"D":5},"C":{"D":1},"D":{}}
dist,next_hop=floyd_warshall(graph)
assert dist["A"]["D"]==4 and restore_path(next_hop,"A","D")==["A","B","C","D"]
assert restore_path(next_hop,"D","A")==[] and restore_path(next_hop,"D","D")==["D"]
assert floyd_warshall({})==({},{})
for bad in ({"A":{"A":-1}},{"A":{"B":-2},"B":{"A":1}}):
    try:floyd_warshall(bad);raise AssertionError("negative cycle missed")
    except ValueError:pass
print("A 到 D：",dist["A"]["D"],"路径：",restore_path(next_hop,"A","D"))
print("全源距离矩阵：")
for i in graph:print(" ",i,[dist[i][j] for j in graph])
