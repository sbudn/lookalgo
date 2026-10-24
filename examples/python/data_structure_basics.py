def views(records):
    sequence = [key for key, count in records]
    members = set(sequence)
    totals = {}
    for key, count in records:
        totals[key] = totals.get(key, 0) + count
    return sequence, members, totals


records = [("A", 2), ("B", 1), ("A", 3)]
sequence, members, totals = views(records)
assert sequence == ["A", "B", "A"]
assert members == {"A", "B"}
assert totals == {"A": 5, "B": 1}
assert views([]) == ([], set(), {})
assert views([("A", 0)])[2] == {"A": 0}
print("序列：", sequence, "集合：", sorted(members), "映射：", totals)
