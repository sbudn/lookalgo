graph = {"A": [("B", 3), ("C", 2)], "B": [("D", 4)], "C": [("D", 6)], "D": []}
vertices = list("ABCD")
indegree = {v: 0 for v in vertices}
for u in graph:
    for v, _ in graph[u]:
        indegree[v] += 1
order, queue = [], [v for v in vertices if indegree[v] == 0]
while queue:
    u = queue.pop(0)
    order.append(u)
    for v, _ in graph[u]:
        indegree[v] -= 1
        if indegree[v] == 0:
            queue.append(v)

earliest = {v: 0 for v in vertices}
for u in order:
    for v, w in graph[u]:
        earliest[v] = max(earliest[v], earliest[u] + w)
print("拓扑序：", order)
print("各事件最早开始时间：", earliest)
print("总工期：", earliest["D"])
