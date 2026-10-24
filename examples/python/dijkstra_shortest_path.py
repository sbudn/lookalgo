import math

def dijkstra(graph,start):
    if start not in graph:raise ValueError("start missing")
    if any(v not in graph or w<0 for edges in graph.values() for v,w in edges.items()):raise ValueError("declared vertices and nonnegative edges required")
    distance={v:math.inf for v in graph};distance[start]=0
    parent={start:None};settled=set()
    while len(settled)<len(graph):
        current=min((v for v in graph if v not in settled),key=lambda v:distance[v])
        if distance[current]==math.inf:break
        settled.add(current)
        for neighbor,weight in graph[current].items():
            candidate=distance[current]+weight
            if candidate<distance[neighbor]:distance[neighbor]=candidate;parent[neighbor]=current
    return distance,parent

def restore_path(parent,start,goal):
    if goal not in parent:return []
    path=[];node=goal
    while node is not None:path.append(node);node=parent[node]
    path.reverse()
    return path if path and path[0]==start else []

graph={"A":{"B":1,"C":4},"B":{"C":2,"D":5},"C":{"D":1},"D":{}}
distance,parent=dijkstra(graph,"A")
assert distance=={"A":0,"B":1,"C":3,"D":4}
assert restore_path(parent,"A","D")==["A","B","C","D"]
assert restore_path(parent,"A","A")==["A"]
assert restore_path(parent,"A","X")==[]
assert dijkstra({"A":{},"B":{}},"A")[0]["B"]==math.inf
try:dijkstra({"A":{"B":-1},"B":{}},"A");raise AssertionError("negative edge accepted")
except ValueError:pass
print("A 到各点的最短距离：",distance)
print("A 到 D 的路径：",restore_path(parent,"A","D"))
