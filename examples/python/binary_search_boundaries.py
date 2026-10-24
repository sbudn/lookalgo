def lower_bound(values, target):
    left, right = 0, len(values)
    while left < right:
        mid = (left + right) // 2
        if values[mid] >= target:
            right = mid
        else:
            left = mid + 1
    return left


def upper_bound(values, target):
    left, right = 0, len(values)
    while left < right:
        mid = (left + right) // 2
        if values[mid] > target:
            right = mid
        else:
            left = mid + 1
    return left


def min_capacity(weights, days):
    if days <= 0 or any(w < 0 for w in weights):
        raise ValueError("nonnegative weights and positive days required")
    if not weights:
        return 0
    def feasible(capacity):
        used_days, load = 1, 0
        for weight in weights:
            if load + weight > capacity:
                used_days += 1
                load = 0
            load += weight
        return used_days <= days
    left, right = max(weights), sum(weights)
    while left < right:
        mid = (left + right) // 2
        if feasible(mid):
            right = mid
        else:
            left = mid + 1
    return left


from bisect import bisect_left, bisect_right
data = [1, 2, 2, 2, 4]
for target in range(6):
    assert lower_bound(data,target) == bisect_left(data,target)
    assert upper_bound(data,target) == bisect_right(data,target)
assert lower_bound([],1) == upper_bound([],1) == 0
assert min_capacity([1,2,3,4,5],2) == 9
assert min_capacity([],1) == 0
print("匹配区间：",lower_bound(data,2),upper_bound(data,2),"最小容量：",min_capacity([1,2,3,4,5],2))
