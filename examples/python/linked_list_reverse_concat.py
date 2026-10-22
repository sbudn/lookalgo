class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def build(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head

def to_list(head):
    out, node = [], head
    while node:
        out.append(node.value)
        node = node.next
    return out

def reverse(head):
    prev, current = None, head
    while current:
        nxt = current.next
        current.next = prev
        prev, current = current, nxt
    return prev

def concat(a, b):
    if a is None:
        return b
    tail = a
    while tail.next:
        tail = tail.next
    tail.next = b
    return a

a = build([1, 2, 3])
print("反转 a：", to_list(reverse(a)))
print("串接 a+b：", to_list(concat(build([1, 2]), build([3, 4]))))
