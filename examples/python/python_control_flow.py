values = [3, 1, 4]
total = 0
large = []
for value in values:
    total = total + value
    if value > 2:
        large.append(value)
print(total)  # 8
print(large)  # [3, 4]
