def reverse_with_stack(values):
    """返回反向新列表；不修改输入。"""
    stack = []
    for value in values:
        stack.append(value)
    result = []
    while stack:
        result.append(stack.pop())
    return result


print(reverse_with_stack([1, 2, 3]))  # [3, 2, 1]
for values in ([], [7], [1, 2, 3], [2, 2, 1]):
    before = values[:]
    result = reverse_with_stack(values)
    assert result == values[::-1]
    assert result is not values and values == before
stack = [1, 2, 3]
removed = [stack.pop(), stack.pop()]
stack.append(4)
assert stack == [1, 4] and removed == [3, 2]
