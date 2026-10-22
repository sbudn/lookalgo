def fibonacci_search(values, target):
    fibs = [1, 1]
    while fibs[-1] < len(values):
        fibs.append(fibs[-1] + fibs[-2])
    offset, k = -1, len(fibs) - 1
    while k > 0:
        index = min(offset + fibs[k - 1], len(values) - 1)
        if values[index] < target:
            offset, k = index, k - 2
        elif values[index] > target:
            k -= 1
        else:
            return index
    return -1

data = [10, 20, 30, 40, 50, 60, 70, 80]
print("找 60：", fibonacci_search(data, 60))
print("找 10：", fibonacci_search(data, 10))
print("找 100：", fibonacci_search(data, 100))
