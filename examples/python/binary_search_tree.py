class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    else:
        root.right = insert(root.right, value)
    return root

def search(root, value):
    while root:
        if root.value == value:
            return root
        root = root.left if value < root.value else root.right
    return None


def delete(root, value):
    if root is None:
        return None
    if value < root.value:
        root.left = delete(root.left, value)
    elif value > root.value:
        root.right = delete(root.right, value)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        successor = root.right
        while successor.left:
            successor = successor.left
        root.value = successor.value
        root.right = delete(root.right, successor.value)
    return root


def inorder(node, out):
    if node:
        inorder(node.left, out)
        out.append(node.value)
        inorder(node.right, out)

root = None
for v in (8, 3, 10, 1, 6):
    root = insert(root, v)
result = []
inorder(root, result)
print("中序遍历（升序）：", result)

assert search(root,6).value == 6 and search(root,5) is None
root = delete(root,8)
after = []; inorder(root,after)
assert after == [1,3,6,10]
root = delete(root,1)  # Leaf.
root = delete(root,3)  # One child.
root = delete(root,99) # Missing key leaves the tree unchanged.
after = []; inorder(root,after)
assert after == [6,10]
root = insert(root,10)
root = delete(root,10) # Remove exactly one occurrence.
after = []; inorder(root,after)
assert after == [6,10]
assert delete(None,1) is None
print("删除与查找检查通过：",after)
