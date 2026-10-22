matrix = [[0, 0, 5], [0, 8, 0], [3, 0, 0]]
triples = [(i, j, matrix[i][j]) for i in range(3) for j in range(3) if matrix[i][j] != 0]
print("非零三元组：", triples)
print("压缩后只存", len(triples), "项（原 9 格）")
upper = sum(1 for i in range(3) for j in range(3) if j >= i)
print("3 阶上三角元素个数：", upper)
