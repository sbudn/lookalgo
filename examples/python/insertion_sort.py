def insertion_sort(values):
    """原地非降序排序，返回原列表；严格大于时才移动。"""
    for i in range(1, len(values)):
        current = values[i]
        j = i - 1
        while j >= 0 and values[j] > current:
            values[j + 1] = values[j]
            j -= 1
        values[j + 1] = current
    return values


print(insertion_sort([5, 2, 4, 1]))  # [1, 2, 4, 5]
for values in ([], [3], [4, 3, 2, 1], [-2, 3, -2], [1, 2, 3, 4]):
    expected = sorted(values)
    result = insertion_sort(values)
    assert result is values and values == expected
