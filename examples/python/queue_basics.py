from collections import deque


def serve_in_order(values):
    """按输入顺序服务；使用新队列，不修改原列表。"""
    queue = deque(values)
    result = []
    while queue:
        result.append(queue.popleft())
    return result


print(serve_in_order([1, 2, 3]))  # [1, 2, 3]
for values in ([], [7], [1, 2, 3], [2, 2, 1]):
    before = values[:]
    result = serve_in_order(values)
    assert result == before and values == before and result is not values
queue = deque([1, 2, 3])
assert queue.popleft() == 1
queue.append(4)
assert list(queue) == [2, 3, 4]
assert queue.popleft() == 2 and list(queue) == [3, 4]
