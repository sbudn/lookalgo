def max_fixed_sum(values, k):
    if not 1 <= k <= len(values):
        raise ValueError("require 1 <= k <= n")
    current = 0
    for i in range(k):
        current += values[i]
    best = current
    for right in range(k, len(values)):
        current += values[right] - values[right - k]
        best = max(best, current)
    return best


def min_positive_window(values, target):
    if target <= 0 or any(value <= 0 for value in values):
        raise ValueError("positive values and target required")
    left, current, best = 0, 0, len(values) + 1
    for right, value in enumerate(values):
        current += value
        while current >= target:
            best = min(best, right - left + 1)
            current -= values[left]
            left += 1
    return 0 if best > len(values) else best


data = [2, 1, 3, 2, 4]
assert max_fixed_sum(data, 3) == 9
assert min_positive_window(data, 7) == 3
assert min_positive_window([], 7) == 0
assert min_positive_window([2], 3) == 0
for k in range(1, len(data) + 1):
    assert max_fixed_sum(data, k) == max(sum(data[i:i+k]) for i in range(len(data)-k+1))
for target in range(1, 16):
    lengths = [j-i for i in range(len(data)) for j in range(i+1,len(data)+1) if sum(data[i:j]) >= target]
    assert min_positive_window(data,target) == min(lengths,default=0)
print("最大固定窗口和：", max_fixed_sum(data, 3), "最短达标长度：", min_positive_window(data, 7))
