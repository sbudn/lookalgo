def radix_sort(values):
    place, result = 1, list(values)
    while place <= max(values, default=0):
        buckets = [[] for _ in range(10)]
        for v in result:
            buckets[v // place % 10].append(v)
        result = [v for bucket in buckets for v in bucket]
        place *= 10
    return result

print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))
