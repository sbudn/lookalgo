solutions = []

def safe(queens, row, col):
    for r, c in enumerate(queens):
        if c == col or abs(r - row) == abs(c - col):
            return False
    return True

def place(queens, n):
    if len(queens) == n:
        solutions.append(list(queens))
        return
    row = len(queens)
    for col in range(n):
        if safe(queens, row, col):
            queens.append(col)
            place(queens, n)
            queens.pop()                # 回溯

place([], 4)
print("4 皇后解的个数：", len(solutions))
print("第一个解（各行皇后的列号）：", solutions[0])
