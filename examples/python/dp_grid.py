from math import inf


def count_paths(blocked):
    rows, cols = len(blocked), len(blocked[0]) if blocked else 0
    if any(len(row)!=cols for row in blocked):
        raise ValueError("rectangular grid required")
    if not rows or not cols:
        return 0
    ways = [[0]*cols for _ in range(rows)]
    for i in range(rows):
        for j in range(cols):
            if blocked[i][j]:
                continue
            if i==j==0:
                ways[i][j]=1
            else:
                ways[i][j]=(ways[i-1][j] if i else 0)+(ways[i][j-1] if j else 0)
    return ways[-1][-1]


def min_cost_path(grid):
    rows, cols = len(grid), len(grid[0]) if grid else 0
    if any(len(row)!=cols for row in grid):
        raise ValueError("rectangular grid required")
    if not rows or not cols:
        return inf, []
    cost=[[inf]*cols for _ in range(rows)]
    parent=[[None]*cols for _ in range(rows)]
    for i in range(rows):
        for j in range(cols):
            if i==j==0:
                cost[i][j]=grid[i][j]
                continue
            if i and cost[i-1][j]<cost[i][j]:
                cost[i][j],parent[i][j]=cost[i-1][j],(i-1,j)
            if j and cost[i][j-1]<cost[i][j]:
                cost[i][j],parent[i][j]=cost[i][j-1],(i,j-1)
            cost[i][j]+=grid[i][j]
    path,position=[],(rows-1,cols-1)
    while position is not None:
        path.append(position)
        position=parent[position[0]][position[1]]
    return cost[-1][-1],list(reversed(path))


assert count_paths([[0,0,0],[0,1,0],[0,0,0]])==2
assert count_paths([[1]])==0 and count_paths([[0]])==1
assert count_paths([])==0
grid=[[1,3,1],[1,5,1],[4,2,1]]
cost,path=min_cost_path(grid)
assert cost==7 and sum(grid[i][j] for i,j in path)==cost
assert path[0]==(0,0) and path[-1]==(2,2)
assert min_cost_path([[5]])==(5,[(0,0)])
print("最小代价与路径：",cost,path)
