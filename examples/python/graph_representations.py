def representations(vertices, edges, directed=False):
    index = {v: i for i, v in enumerate(vertices)}
    matrix = [[None for _ in vertices] for _ in vertices]
    adjacency = {v: [] for v in vertices}
    for u, v, weight in edges:
        matrix[index[u]][index[v]] = weight
        adjacency[u].append((v, weight))
        if not directed and u != v:
            matrix[index[v]][index[u]] = weight
            adjacency[v].append((u, weight))
    return matrix, adjacency


vertices = ["A", "B", "C", "D"]
edges = [("A", "B", 1), ("B", "C", 1)]
matrix, adjacency = representations(vertices, edges)
assert adjacency["D"] == [] and matrix[0][2] is None
assert matrix[0][1] == matrix[1][0] == 1
zero, _ = representations(vertices, [("A", "B", 0)], True)
assert zero[0][1] == 0 and zero[1][0] is None
assert representations([], []) == ([], {})
print("邻接矩阵：", matrix)
print("邻接表：", adjacency)
