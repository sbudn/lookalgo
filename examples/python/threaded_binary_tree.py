class Node:
    def __init__(self, value):
        self.value, self.left, self.right = value, None, None
        self.left_thread = self.right_thread = False

a, b, c = Node(1), Node(2), Node(3)
b.left, b.right = a, c                 # 中序：a b c
a.right, a.right_thread = b, True      # a 没有右孩子，右指针作线索 → 后继 b
c.left, c.left_thread = b, True        # c 没有左孩子，左指针作线索 → 前驱 b

def first_inorder(node):
    while node is not None and node.left is not None and not node.left_thread:
        node = node.left
    return node

order, node = [], first_inorder(b)
while node:
    order.append(node.value)
    if node.right_thread:
        node = node.right             # 沿线索一步到后继
    else:
        node = first_inorder(node.right)
print("线索中序：", order)
