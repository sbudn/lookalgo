def shell_sort(values):
    gap = len(values) // 2
    while gap > 0:
        for start in range(gap):
            for i in range(start + gap, len(values), gap):
                current, j = values[i], i
                while j >= gap and values[j - gap] > current:
                    values[j] = values[j - gap]
                    j -= gap
                values[j] = current
        gap //= 2
    return values

print(shell_sort([8, 3, 7, 1, 6, 2, 5, 4]))
