p = [2, 0, 3]   # 2 + 0x + 3x^2
q = [1, 4, 0]   # 1 + 4x
added = [p[i] + q[i] for i in range(3)]
print("和的系数：", added)

def evaluate(coeffs, x):
    result = 0
    for c in reversed(coeffs):
        result = result * x + c
    return result

print("p(2) =", evaluate(p, 2))
