def sum_to(n):
    if n < 0:
        raise ValueError("n must be nonnegative")
    if n == 0:
        return 0
    return n + sum_to(n - 1)


print(sum_to(3))  # 6
assert [sum_to(n) for n in (0, 1, 3, 5)] == [0, 1, 6, 15]
try:
    sum_to(-1)
except ValueError:
    pass  # 预期异常，已经正确拒绝负数。
else:
    raise AssertionError("负数必须被拒绝")
