def binary_search(values, target):
    """输入已非降序；返回某个匹配索引或 -1，不修改输入。"""
    left, right = 0, len(values) - 1
    while left <= right:
        # @anchor binary.mid
        mid = (left + right) // 2
        if values[mid] == target:
            # @anchor binary.found
            return mid
        if values[mid] < target:
            # @anchor binary.left
            left = mid + 1
        else:
            # @anchor binary.right
            right = mid - 1
    # @anchor binary.missing
    return -1


values = [1, 3, 5, 7, 9, 11, 13]
print(binary_search(values, 9))  # 4
print(binary_search(values, 6))  # -1
assert binary_search(values, 9) == 4
for target in (0, 6, 14):
    assert binary_search(values, target) == -1
assert binary_search(values, 1) == 0
assert binary_search(values, 13) == 6
assert binary_search([], 9) == -1
assert binary_search([7], 7) == 0
assert binary_search([7], 8) == -1
duplicates = [1, 2, 2, 2, 3]
index = binary_search(duplicates, 2)
assert 0 <= index < len(duplicates) and duplicates[index] == 2
assert values == [1, 3, 5, 7, 9, 11, 13]
assert duplicates == [1, 2, 2, 2, 3]
