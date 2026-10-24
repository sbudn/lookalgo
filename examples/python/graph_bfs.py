from collections import deque


def bfs_with_distances(graph, start):
    """按邻接列表顺序搜索可达部分；返回顺序与无权最短距离。"""
    if start not in graph:
        return [], {}
    # @anchor bfs.start
    queue, distance = deque([start]), {start: 0}
    order = []
    while queue:
        # @anchor bfs.visit
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            # @anchor bfs.check
            if neighbor not in distance:
                # @anchor bfs.enqueue
                distance[neighbor] = distance[node] + 1
                queue.append(neighbor)
    # @anchor bfs.done
    return order, distance


def bfs(graph, start):
    order, distance = bfs_with_distances(graph, start)
    return order


def shortest_path(graph, start, goal):
    if start not in graph or goal not in graph:
        return []
    queue, parent = deque([start]), {start: None}
    while queue:
        node = queue.popleft()
        if node == goal:
            path = []
            while node is not None:
                path.append(node)
                node = parent[node]
            return list(reversed(path))
        for neighbor in graph[node]:
            if neighbor not in parent:
                parent[neighbor] = node
                queue.append(neighbor)
    return []


graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C"], "E": []}
print(bfs_with_distances(graph, "A"))
assert bfs_with_distances(graph, "A") == (["A", "B", "C", "D"], {"A": 0, "B": 1, "C": 1, "D": 2})
assert bfs_with_distances(graph, "E") == (["E"], {"E": 0})
assert bfs_with_distances(graph, "X") == ([], {})
assert bfs_with_distances({}, "A") == ([], {})
assert bfs({"A": ["B"], "B": ["A"]}, "A") == ["A", "B"]
assert graph == {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C"], "E": []}
assert shortest_path(graph, "A", "D") == ["A", "B", "D"]
assert shortest_path(graph, "A", "E") == []
assert shortest_path(graph, "E", "E") == ["E"]
