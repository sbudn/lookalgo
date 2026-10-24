from itertools import product


def incorrect_max(values):
    largest = 0
    for value in values:
        largest = max(largest, value)
    return largest


def maximum(values):
    if not values:
        return None
    largest = values[0]
    for index in range(1, len(values)):
        if values[index] > largest:
            largest = values[index]
    return largest


assert incorrect_max([-3, -1]) == 0
assert maximum([-3, -1]) == -1
for size in range(5):
    for data in product((-1, 0, 1), repeat=size):
        assert maximum(data) == (max(data) if data else None)
print("反例：", incorrect_max([-3, -1]), "正确值：", maximum([-3, -1]))
