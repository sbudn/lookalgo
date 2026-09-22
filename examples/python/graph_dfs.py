def dfs(graph, start):
    """返回可达节点顺序；不修改图，起点不存在返回空列表。"""
    if start not in graph:
        return []
    discovered, order = set(), []

    def visit(node):
        # @anchor dfs.enter
        discovered.add(node)
        order.append(node)
        for neighbor in graph[node]:
            # @anchor dfs.check
            if neighbor not in discovered:
                visit(neighbor)
        # @anchor dfs.return
        return

    visit(start)
    # @anchor dfs.done
    return order


graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C"], "E": []}
print(dfs(graph, "A"))  # ['A', 'B', 'D', 'C']
assert dfs(graph, "A") == ["A", "B", "D", "C"]
assert dfs(graph, "A") == ["A", "B", "D", "C"]  # 每次调用创建新的发现集合。
assert dfs(graph, "E") == ["E"]
assert dfs(graph, "X") == [] and dfs({}, "A") == []
assert dfs({"A": ["B"], "B": ["A"]}, "A") == ["A", "B"]
assert graph == {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C"], "E": []}
