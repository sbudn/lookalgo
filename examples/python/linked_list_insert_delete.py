class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def to_list(head):
    values, node = [], head
    while node:
        values.append(node.value)
        node = node.next
    return values

head = Node(1, Node(2, Node(3)))
node = Node(9)                     # 在 1 之后插入 9
node.next = head.next              # 先接：9 握住 2
head.next = node                   # 后断：1 指向 9
print("插入后：", to_list(head))
head.next = head.next.next         # 删除 9：1 直接指向 2
print("删除后：", to_list(head))
