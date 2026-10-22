a = [[1, 2], [3, 4]]
b = [[5, 6], [7, 8]]
added = [[a[i][j] + b[i][j] for j in range(2)] for i in range(2)]
transposed = [[a[j][i] for j in range(2)] for i in range(2)]
product = [[sum(a[i][k] * b[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
print("相加：", added)
print("转置：", transposed)
print("相乘：", product)
