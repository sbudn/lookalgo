def quick_sort(values):
    if len(values) <= 1:
        return values
    pivot, rest = values[0], values[1:]
    left = [v for v in rest if v <= pivot]
    right = [v for v in rest if v > pivot]
    return quick_sort(left) + [pivot] + quick_sort(right)

print(quick_sort([6, 2, 8, 1, 5]))
