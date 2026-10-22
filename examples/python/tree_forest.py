class Node:
    def __init__(self, value):
        self.value, self.left, self.right = value, None, None

# 树：根 A，孩子 B、C；B 又有孩子 D
# 左孩子右兄弟：A.left=B，B.left=D，B.right=C
a, b, c, d = Node("A"), Node("B"), Node("C"), Node("D")
a.left, b.right, b.left = b, c, d

def show(node, depth=0):
    if node:
        print("  " * depth + node.value)
        show(node.left, depth + 1)      # 孩子
        show(node.right, depth)          # 兄弟

show(a)
print("A 的左孩子是", a.left.value, "；B 的右兄弟是", b.right.value)
