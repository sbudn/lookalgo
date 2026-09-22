def merge(left, right):
    """两边必须非降序；返回新列表，不修改输入。"""
    i, j = 0, 0
    result = []
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:  # 相等时先取左边，保持稳定。
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    while i < len(left):
        result.append(left[i])
        i += 1
    while j < len(right):
        result.append(right[j])
        j += 1
    return result


def merge_sort(values):
    """返回有序新列表；空输入/单元素也返回副本。"""
    if len(values) <= 1:
        return values[:]
    mid = len(values) // 2
    left = merge_sort(values[:mid])
    right = merge_sort(values[mid:])
    return merge(left, right)


print(merge([1, 4], [2, 3]))  # [1, 2, 3, 4]
print(merge_sort([4, 1, 3, 2]))  # [1, 2, 3, 4]
for left, right in (([], []), ([], [1]), ([1], []), ([1, 4], [2, 3]), ([1, 2], [3, 4]), ([3, 4], [1, 2]), ([2], [2])):
    before_left, before_right = left[:], right[:]
    result = merge(left, right)
    assert result == sorted(left + right)
    assert left == before_left and right == before_right
    assert result is not left and result is not right
for values in ([], [3], [4, 1, 3, 2], [1, 2, 3], [3, 2, 1], [-2, 3, -2]):
    before = values[:]
    result = merge_sort(values)
    assert result == sorted(before) and values == before and result is not values
