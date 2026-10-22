TABLE = 10
table = [None] * TABLE

def insert_linear(key):
    index = key % TABLE
    while table[index] is not None:
        index = (index + 1) % TABLE
    table[index] = key
    return index

for key in (5, 15, 25):
    print(key, "落在下标", insert_linear(key))
print("表内容：", table)
