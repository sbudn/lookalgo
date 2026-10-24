def pair_sum(values, target):
    left, right = 0, len(values) - 1
    while left < right:
        total = values[left] + values[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1
        else:
            right -= 1
    return []


def deduplicate(values):
    write = 0
    for read in range(len(values)):
        if write == 0 or values[read] != values[write - 1]:
            values[write] = values[read]
            write += 1
    return write


class Node:
    def __init__(self, value, next=None):
        self.value, self.next = value, next


def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow


def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False


assert pair_sum([1, 2, 4, 7, 11], 9) == [1, 3]
assert pair_sum([2, 2], 4) == [0, 1]
assert pair_sum([], 0) == pair_sum([1], 2) == []
data = [1, 1, 2, 2, 3]
length = deduplicate(data)
assert data[:length] == [1, 2, 3]
assert deduplicate([]) == 0
head = Node(1, Node(1, Node(2, Node(3))))
assert middle(head).value == 2 and not has_cycle(head)
head.next.next.next.next = head.next
assert has_cycle(head) and not has_cycle(None)
print("两数和索引：", pair_sum([1, 2, 4, 7, 11], 9))
print("去重前缀：", data[:length])
