graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C"]}

def spanning_edges(graph, start):
    tree_edges, seen, stack = [], {start}, [start]
    while stack:
        node = stack.pop()
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                tree_edges.append((node, neighbor))
                stack.append(neighbor)
    return tree_edges

edges = spanning_edges(graph, "A")
print("生成树边：", edges)
print("边数 =", len(edges), "（顶点数 − 1）")
