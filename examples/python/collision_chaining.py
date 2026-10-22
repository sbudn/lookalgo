TABLE = 5
buckets = [[] for _ in range(TABLE)]

def insert(key):
    buckets[key % TABLE].append(key)

for key in (7, 12, 17, 3):
    insert(key)
print("桶内容：", buckets)
print("12 在第", 12 % TABLE, "桶，桶内比较", buckets[12 % TABLE].index(12) + 1, "次")
