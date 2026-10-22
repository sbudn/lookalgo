def sequential_search(values, target):
    for index, value in enumerate(values):
        if value == target:
            return index
    return -1

print(sequential_search([4, 8, 15, 16], 15))
print(sequential_search([4, 8, 15, 16], 99))
