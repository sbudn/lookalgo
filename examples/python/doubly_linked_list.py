class Node:
    def __init__(self, value):
        self.value = value
        self.prev = None
        self.next = None

a, b, c = Node(1), Node(2), Node(3)
a.next, b.prev = b, a
b.next, c.prev = c, b

forward, node = [], a
while node:
    forward.append(node.value)
    node = node.next
backward, node = [], c
while node:
    backward.append(node.value)
    node = node.prev
print("正向：", forward)
print("反向：", backward)

d = Node(9)                          # 在 b 之后插入 9
d.prev, d.next = b, c
b.next, c.prev = d, d
node, out = a, []
while node:
    out.append(node.value)
    node = node.next
print("插入后：", out)
