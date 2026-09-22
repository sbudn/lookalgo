def sum_values(values):
    total = 0
    for value in values:
        total += value
    return total


print(sum_values([3, 1, 4]))  # 8
print(sum_values([]))  # 0
