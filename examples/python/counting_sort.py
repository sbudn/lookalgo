def counting_sort(records, max_span=1_000_000):
    if not records:
        return []
    low = min(key for key, _ in records)
    high = max(key for key, _ in records)
    span = high - low + 1
    if span > max_span:
        raise ValueError("key range too large for this example")
    counts = [0] * span
    for key, _ in records:
        counts[key - low] += 1
    for i in range(1, span):
        counts[i] += counts[i - 1]
    output = [None] * len(records)
    for record in reversed(records):
        key = record[0] - low
        counts[key] -= 1
        output[counts[key]] = record
    return output


records = [(-1,"A"),(2,"B"),(-1,"C"),(0,"D")]
assert counting_sort(records) == [(-1,"A"),(-1,"C"),(0,"D"),(2,"B")]
assert counting_sort([]) == []
assert counting_sort([(3,"x"),(3,"y")]) == [(3,"x"),(3,"y")]
print("稳定计数排序：", counting_sort(records))
