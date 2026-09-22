graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"],
    "E": [],
}
print(graph["A"])  # ['B', 'C']
print(graph["E"])  # []


def edge_count(graph):
    """输入为合法无向简单图：每条边在两端各记录一次。"""
    entries = 0
    for neighbors in graph.values():
        entries += len(neighbors)
    return entries // 2


print(edge_count(graph))  # 4
assert edge_count(graph) == 4
assert edge_count({}) == 0
assert edge_count({"A": []}) == 0
assert edge_count({"A": ["B"], "B": ["A"]}) == 1
for node in graph:
    assert len(graph[node]) == len(set(graph[node]))
    for neighbor in graph[node]:
        assert node in graph[neighbor] and node != neighbor
