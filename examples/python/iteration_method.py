def sqrt_iter(guess, value):
    for _ in range(20):
        guess = (guess + value / guess) / 2      # 不动点形式：x = (x + a/x) / 2
    return guess

def count_iterations(value, tolerance=1e-10):
    guess, steps = 1.0, 0
    while abs(guess * guess - value) > tolerance:
        guess = (guess + value / guess) / 2
        steps += 1
    return steps

print("sqrt(2) ≈", sqrt_iter(1.0, 2))
print("达到 1e-10 精度所需步数：", count_iterations(2))
