import heapq
import itertools
import math


def astar(graph, start, goal, heuristic):
    if start not in graph or goal not in graph:
        raise ValueError("start and goal must be vertices")
    if heuristic(goal) != 0:
        raise ValueError("goal heuristic must be zero")
    for neighbors in graph.values():
        if any(v not in graph or not math.isfinite(w) or w<0 for v,w in neighbors.items()):
            raise ValueError("finite nonnegative edges and declared vertices required")
    counter=itertools.count()
    distance,parent={start:0},{start:None}
    queue=[(heuristic(start),next(counter),start,0)]
    while queue:
        _,_,node,queued_g=heapq.heappop(queue)
        if queued_g != distance.get(node,math.inf):
            continue
        if node==goal:
            path=[]
            while node is not None:
                path.append(node);node=parent[node]
            return queued_g,list(reversed(path))
        for neighbor,weight in graph[node].items():
            candidate=queued_g+weight
            if candidate<distance.get(neighbor,math.inf):
                distance[neighbor],parent[neighbor]=candidate,node
                heapq.heappush(queue,(candidate+heuristic(neighbor),next(counter),neighbor,candidate))
    return math.inf,[]


graph={"A":{"B":1,"C":4},"B":{"C":2,"D":5},"C":{"D":1},"D":{}}
h={"A":3,"B":2,"C":1,"D":0}
assert astar(graph,"A","D",h.__getitem__)==(4,["A","B","C","D"])
assert astar(graph,"D","A",lambda _:0)==(math.inf,[])
assert astar(graph,"A","A",lambda _:0)==(0,["A"])
# Admissible but inconsistent: A must be reopened after B improves it.
reopen={"S":{"A":3,"B":1},"A":{"G":2},"B":{"A":1},"G":{}}
estimate={"S":0,"A":0,"B":3,"G":0}
assert astar(reopen,"S","G",estimate.__getitem__)==(4,["S","B","A","G"])
print("A* 成本与路径：",astar(graph,"A","D",h.__getitem__))
