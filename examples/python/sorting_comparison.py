import random

data = [9, 3, 7, 1, 5, 3, 8]

def bubble(values):
    values = values[:]
    for end in range(len(values) - 1, 0, -1):
        for i in range(end):
            if values[i] > values[i + 1]:
                values[i], values[i + 1] = values[i + 1], values[i]
    return values

def insertion(values):
    values = values[:]
    for i in range(1, len(values)):
        key, j = values[i], i - 1
        while j >= 0 and values[j] > key:
            values[j + 1] = values[j]
            j -= 1
        values[j + 1] = key
    return values

def quick(values):
    if len(values) <= 1:
        return values
    pivot, rest = values[0], values[1:]
    return quick([v for v in rest if v < pivot]) + [pivot] + quick([v for v in rest if v >= pivot])

print("冒泡：", bubble(data))
print("插入：", insertion(data))
print("快排：", quick(data))
random.seed(1)
big = [random.randint(0, 999) for _ in range(100)]
print("百级随机数据结果一致：", bubble(big) == insertion(big) == quick(big) == sorted(big))
