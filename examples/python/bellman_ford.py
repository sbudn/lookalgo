from math import inf


def bellman_ford(vertices, edges, start):
    vertices=list(vertices)
    distance={v:inf for v in vertices}
    if start not in distance or len(distance)!=len(vertices):
        raise ValueError("unique vertices containing start required")
    if any(u not in distance or v not in distance for u,v,w in edges):
        raise ValueError("edge endpoint missing")
    distance[start]=0
    parent={start:None}
    for _ in range(len(vertices)-1):
        next_distance=distance.copy()
        changed=False
        for u,v,w in edges:
            if distance[u]!=inf and distance[u]+w<next_distance[v]:
                next_distance[v]=distance[u]+w
                parent[v]=u
                changed=True
        distance=next_distance
        if not changed:
            break
    if any(distance[u]!=inf and distance[u]+w<distance[v] for u,v,w in edges):
        raise ValueError("negative cycle reachable from start")
    return distance,parent


edges=[("S","A",4),("S","B",5),("A","B",-2)]
distance,parent=bellman_ford("SAB",edges,"S")
assert distance=={"S":0,"A":4,"B":2}
assert bellman_ford("SABXY",edges+[("X","Y",-2),("Y","X",1)],"S")[0]["X"]==inf
try:
    bellman_ford("SAB",edges+[("B","A",1)],"S")
    raise AssertionError("reachable negative cycle missed")
except ValueError:
    pass
print("负权单源距离：",distance)
