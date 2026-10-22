def hash_code(key, size):
    return key % size

size = 7
table = [[] for _ in range(size)]
for key in (15, 11, 27, 8):
    table[hash_code(key, size)].append(key)
print("桶分布：", table)
print("查找 27：先算 27 % 7 =", hash_code(27, size), "，再进桶")
