class Node:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

root = Node(1, Node(2, Node(4), Node(5)), Node(3))

def preorder(node, out):
    if node:
        out.append(node.value); preorder(node.left, out); preorder(node.right, out)

def inorder(node, out):
    if node:
        inorder(node.left, out); out.append(node.value); inorder(node.right, out)

def postorder(node, out):
    if node:
        postorder(node.left, out); postorder(node.right, out); out.append(node.value)

def level_order(root):
    from collections import deque
    queue, out = deque([root]), []
    while queue:
        node = queue.popleft()
        out.append(node.value)
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    return out

out = []; preorder(root, out); print("前序：", out)
out = []; inorder(root, out); print("中序：", out)
out = []; postorder(root, out); print("后序：", out)
print("层序：", level_order(root))
