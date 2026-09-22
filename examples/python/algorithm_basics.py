def find_max(values):
    if not values:
        return None
    largest = values[0]
    for value in values[1:]:
        if value > largest:
            largest = value
    return largest


print(find_max([-3, -1]))  # -1
print(find_max([]))  # None
