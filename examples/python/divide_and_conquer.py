def max_of(values):
    if len(values) == 1:
        return values[0]
    middle = len(values) // 2
    left = max_of(values[:middle])
    right = max_of(values[middle:])
    return left if left > right else right

def power(base, exponent):
    if exponent == 0:
        return 1
    half = power(base, exponent // 2)
    return half * half * (base if exponent % 2 else 1)

values = [3, 7, 1, 9, 4]
print("最大值：", max_of(values))
print("2^10 =", power(2, 10))
