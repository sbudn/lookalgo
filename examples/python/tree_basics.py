from collections import deque

tree = {"A": ["B", "C"], "B": ["D"], "C": [], "D": []}


def preorder(tree, root):
    if root is None:
        return []
    result = []

    def visit(node):
        result.append(node)
        for child in tree[node]:
            visit(child)

    visit(root)
    return result


def level_order(tree, root):
    if root is None:
        return []
    queue = deque([root])
    result = []
    while queue:
        node = queue.popleft()
        result.append(node)
        queue.extend(tree[node])
    return result


print(preorder(tree, "A"))  # ['A', 'B', 'D', 'C']
print(level_order(tree, "A"))  # ['A', 'B', 'C', 'D']
assert preorder(tree, "A") == ["A", "B", "D", "C"]
assert level_order(tree, "A") == ["A", "B", "C", "D"]
assert tree == {"A": ["B", "C"], "B": ["D"], "C": [], "D": []}
for traverse in (preorder, level_order):
    assert traverse({}, None) == []
    assert traverse({"A": []}, "A") == ["A"]
    assert traverse({"A": ["B"], "B": ["C"], "C": []}, "A") == ["A", "B", "C"]
    assert traverse({"A": ["B", "C", "D"], "B": [], "C": [], "D": []}, "A") == ["A", "B", "C", "D"]
