def bubble_sort(values):
    """原地升序排序，返回同一个列表对象。"""
    n = len(values)
    for end in range(n - 1, 0, -1):
        swapped = False
        for i in range(end):
            # @anchor bubble.compare
            if values[i] > values[i + 1]:
                # @anchor bubble.swap
                values[i], values[i + 1] = values[i + 1], values[i]
                swapped = True
        # @anchor bubble.pass
        if not swapped:
            break
    # @anchor bubble.done
    return values


print(bubble_sort([5, 1, 4, 2]))  # [1, 2, 4, 5]
for values in ([], [3], [4, 3, 2, 1], [-2, 3, -2], [1, 2, 3, 4]):
    expected = sorted(values)
    result = bubble_sort(values)
    assert result is values and values == expected
