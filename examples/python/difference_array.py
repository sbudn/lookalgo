def range_additions(values, updates):
    n = len(values)
    diff = [0] * (n + 1)
    for i, value in enumerate(values):
        diff[i] = value - (values[i - 1] if i else 0)
    for left, right, delta in updates:
        if not 0 <= left <= right <= n:
            raise ValueError("invalid half-open interval")
        diff[left] += delta
        diff[right] -= delta
    result, current = [], 0
    for change in diff[:n]:
        current += change
        result.append(current)
    return result


assert range_additions([0]*5,[(1,4,3),(2,5,2)]) == [0,3,5,5,2]
assert range_additions([],[(0,0,3)]) == []
assert range_additions([1,2,3],[(0,3,-1),(1,1,9)]) == [0,1,2]
data=[3,-2,5]
assert range_additions(data,[]) == data
print("批量更新后：",range_additions([0]*5,[(1,4,3),(2,5,2)]))
