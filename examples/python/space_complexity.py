def copy_values(values):
    result = []
    for value in values:
        result.append(value)
    return result


def sum_iterative(n):
    total = 0
    for value in range(1, n + 1):
        total += value
    return total


def sum_recursive(n):
    return 0 if n == 0 else n + sum_recursive(n - 1)


def peak_units(n, retain=False):
    """Count live buffer slots, not implementation-specific bytes."""
    live = peak = 0
    for _ in range(n):
        live += n
        peak = max(peak, live)
        if not retain:
            live -= n
    return peak


data = [3, 1, 4, 2]
copied = copy_values(data)
assert copied == data and copied is not data
assert copy_values([]) == []
for n in range(20):
    assert sum_recursive(n) == sum_iterative(n)
    assert peak_units(n) == n
    assert peak_units(n, True) == n * n
print("复用/保留缓冲区的峰值：", peak_units(4), peak_units(4, True))
