def count_visits(values):
    visits = 0
    for _ in values:
        visits += 1
    return visits


def count_pairs(values):
    pairs = 0
    for _ in values:
        for _ in values:
            pairs += 1
    return pairs


def count_triangular_pairs(values):
    """Only visit pairs with i < j: n(n-1)/2 iterations."""
    pairs = 0
    for i in range(len(values)):
        for _ in range(i + 1, len(values)):
            pairs += 1
    return pairs


def count_halvings(size):
    """Nonnegative size; count divisions until size <= 1."""
    steps = 0
    while size > 1:
        size //= 2
        steps += 1
    return steps


print(count_visits([1, 2, 3, 4]))  # 4
print(count_pairs([1, 2, 3, 4]))  # 16


def read_first(values):
    """输入必须非空；读取有效索引一次，不修改列表。"""
    return values[0]


def find_max_indexed(values):
    """空列表返回 None；避免 values[1:] 创建额外列表。"""
    if not values:
        return None
    largest = values[0]
    for index in range(1, len(values)):
        if values[index] > largest:
            largest = values[index]
    return largest


for n in (0, 1, 2, 4, 8):
    data = list(range(n))
    before = data[:]
    assert count_visits(data) == n
    assert count_pairs(data) == n * n
    assert count_triangular_pairs(data) == n * (n - 1) // 2
    assert data == before
assert [count_halvings(n) for n in (0, 1, 2, 4, 8, 16)] == [0, 0, 1, 2, 3, 4]
assert read_first([7, 2]) == 7
assert find_max_indexed([]) is None
assert find_max_indexed([-5, -2, -8]) == -2
assert find_max_indexed([4]) == 4
