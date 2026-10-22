class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

a, b, c = Node(1), Node(2), Node(3)
a.next, b.next, c.next = b, c, a      # 尾指回头，成环

values, node = [], a
while True:
    values.append(node.value)
    node = node.next
    if node is a:
        break
print("环形遍历：", values)
new = Node(9)                        # 在 a 之后插入 9
new.next, a.next = a.next, new
values, node = [], a
while True:
    values.append(node.value)
    node = node.next
    if node is a:
        break
print("插入后：", values)
