def hash_div(key, table_size):
    return key % table_size

for key in (12, 27, 40, 8):
    print(key, "->", hash_div(key, 13))
