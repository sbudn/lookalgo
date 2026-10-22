class Node:
    def __init__(self, value):
        self.value, self.left, self.right = value, None, None

def height(node):
    return 0 if node is None else 1 + max(height(node.left), height(node.right))

def balance_factor(node):
    return height(node.left) - height(node.right)

def rotate_right(y):
    x = y.left
    y.left = x.right
    x.right = y
    return x

def inorder(node, out):
    if node:
        inorder(node.left, out); out.append(node.value); inorder(node.right, out)
    return out

# 依次插入 3, 2, 1 造成 LL 失衡，右旋后恢复平衡
root = Node(3)
root.left = Node(2)
root.left.left = Node(1)
print("旋转前根的平衡因子：", balance_factor(root))
root = rotate_right(root)
print("旋转后根：", root.value, "平衡因子：", balance_factor(root))
print("中序仍有序：", inorder(root, []))
