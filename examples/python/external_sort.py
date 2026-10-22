import heapq

runs = [[1, 5, 9], [2, 6, 10], [3, 7, 11]]
print("k 路归并结果：", list(heapq.merge(*runs)))

def merge_two(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]

merged = runs[0]
for run in runs[1:]:
    merged = merge_two(merged, run)
print("两两归并结果：", merged)
