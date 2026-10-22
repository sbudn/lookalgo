data = [5, 1, 4, 2, 3]

def is_sorted(values):
    return all(values[i] <= values[i + 1] for i in range(len(values) - 1))

print("原数组已有序：", is_sorted(data))
print("排序后已有序：", is_sorted(sorted(data)))

pairs = [(5, "a"), (1, "b"), (5, "c"), (2, "d")]
stable = sorted(pairs, key=lambda p: p[0])
print("稳定排序后：", stable)
