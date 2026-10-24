class UnionFind:
    def __init__(self, n):
        if n < 0:
            raise ValueError("nonnegative size required")
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x):
        if not 0 <= x < len(self.parent):
            raise IndexError("vertex outside union-find")
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        self.components -= 1
        return True

    def connected(self, a, b):
        return self.find(a) == self.find(b)


uf = UnionFind(5)
for a,b in [(0,1),(1,2),(3,4)]:
    assert uf.union(a,b)
assert uf.components == 2 and not uf.connected(0,4)
assert uf.union(2,4) and uf.components == 1
assert not uf.union(0,4) and uf.components == 1
assert UnionFind(0).components == 0
print("分量数：",uf.components,"0 与 4 连通：",uf.connected(0,4))
