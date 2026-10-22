grid = [[1, 2, 3], [4, 5, 6]]
print("行数 × 列数：", len(grid), len(grid[0]))
total = 0
for row in grid:
    for value in row:
        total += value
print("全部元素和：", total)
cube = [[[0, 1], [2, 3]], [[4, 5], [6, 7]]]
print("cube[1][0][1] =", cube[1][0][1])
