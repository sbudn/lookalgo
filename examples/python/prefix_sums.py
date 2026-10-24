def build_prefix(values):
    prefix = [0]
    for value in values:
        prefix.append(prefix[-1] + value)
    return prefix


def range_sum(prefix, left, right):
    if not 0 <= left <= right < len(prefix):
        raise ValueError("invalid half-open interval")
    return prefix[right] - prefix[left]


def build_prefix_2d(grid):
    rows, cols = len(grid), len(grid[0]) if grid else 0
    if any(len(row) != cols for row in grid):
        raise ValueError("rectangular grid required")
    p = [[0] * (cols + 1) for _ in range(rows + 1)]
    for i in range(rows):
        for j in range(cols):
            p[i+1][j+1] = p[i][j+1]+p[i+1][j]-p[i][j]+grid[i][j]
    return p


def rectangle_sum(p, r1, c1, r2, c2):
    if not (0 <= r1 <= r2 < len(p) and 0 <= c1 <= c2 < len(p[0])):
        raise ValueError("invalid rectangle")
    return p[r2][c2]-p[r1][c2]-p[r2][c1]+p[r1][c1]


data = [2, 1, 3, 2, 4]
p = build_prefix(data)
assert p == [0,2,3,6,8,12]
for l in range(6):
    for r in range(l,6):
        assert range_sum(p,l,r) == sum(data[l:r])
assert range_sum(build_prefix([]),0,0) == 0
assert range_sum(build_prefix([-2,3]),0,2) == 1
grid = [[1,2,3],[4,5,6]]
assert rectangle_sum(build_prefix_2d(grid),0,1,2,3) == 16
print("前缀表：",p,"[1,4) 的和：",range_sum(p,1,4))
