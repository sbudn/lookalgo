def fib_table(n):
    table = [0] * (n + 1)
    if n >= 1:
        table[1] = 1
    for i in range(2, n + 1):
        table[i] = table[i - 1] + table[i - 2]
    return table

print("斐波那契表：", fib_table(10))
row = [1]
for _ in range(4):
    row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]
print("帕斯卡三角形第 5 行：", row)
