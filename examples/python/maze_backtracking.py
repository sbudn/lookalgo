maze = [
    [1, 1, 0],
    [0, 1, 0],
    [0, 1, 1],
]

def escape(row, col, path):
    if row < 0 or col < 0 or row >= len(maze) or col >= len(maze[0]):
        return False
    if maze[row][col] != 1:
        return False
    path.append((row, col))
    if (row, col) == (len(maze) - 1, len(maze[0]) - 1):
        return True
    maze[row][col] = 2                  # 标记已走，避免兜圈
    for dr, dc in ((1, 0), (0, 1)):
        if escape(row + dr, col + dc, path):
            return True
    maze[row][col] = 1                  # 回溯：恢复现场
    path.pop()
    return False

path = []
print("能逃脱：", escape(0, 0, path))
print("路径：", path)
