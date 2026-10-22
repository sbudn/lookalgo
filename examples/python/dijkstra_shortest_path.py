import math

graph = {
    "A": {"B": 1, "C": 4},
    "B": {"C": 2, "D": 5},
    "C": {"D": 1},
    "D": {},
}
distance = {v: math.inf for v in graph}
distance["A"] = 0
settled = set()
while len(settled) < len(graph):
    current = min((v for v in graph if v not in settled), key=lambda v: distance[v])
    settled.add(current)
    for neighbor, weight in graph[current].items():
        if distance[current] + weight < distance[neighbor]:
            distance[neighbor] = distance[current] + weight
print("A 到各点的最短距离：", distance)
