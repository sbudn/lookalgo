def interpolation_search(values, target):
    low, high = 0, len(values) - 1
    while low <= high and values[low] <= target <= values[high]:
        if values[high] == values[low]:
            break
        pos = low + (target - values[low]) * (high - low) // (values[high] - values[low])
        if values[pos] == target:
            return pos
        if values[pos] < target:
            low = pos + 1
        else:
            high = pos - 1
    return -1

data = [10, 20, 30, 40, 50]
print("找 40：", interpolation_search(data, 40))
print("找 35：", interpolation_search(data, 35))
