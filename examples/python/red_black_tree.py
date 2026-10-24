class Node:
    def __init__(self, key, red=True):
        self.key,self.red=key,red
        self.left=self.right=None


def red(node):
    return node is not None and node.red


def rotate_left(h):
    x=h.right;h.right=x.left;x.left=h
    x.red,h.red=h.red,True
    return x


def rotate_right(h):
    x=h.left;h.left=x.right;x.right=h
    x.red,h.red=h.red,True
    return x


def insert(root, key):
    def put(h):
        if h is None:
            return Node(key)
        if key<h.key:
            h.left=put(h.left)
        elif key>h.key:
            h.right=put(h.right)
        if red(h.right) and not red(h.left):
            h=rotate_left(h)
        if red(h.left) and red(h.left.left):
            h=rotate_right(h)
        if red(h.left) and red(h.right):
            h.red=not h.red;h.left.red=not h.left.red;h.right.red=not h.right.red
        return h
    root=put(root)
    root.red=False
    return root


def contains(root, key):
    while root:
        if key==root.key:
            return True
        root=root.left if key<root.key else root.right
    return False


def inorder(root):
    return [] if root is None else inorder(root.left)+[root.key]+inorder(root.right)


def validate(root):
    assert not red(root)
    def visit(node, low, high):
        if node is None:
            return 1
        assert low<node.key<high and not red(node.right)
        assert not (red(node) and (red(node.left) or red(node.right)))
        left=visit(node.left,low,node.key);right=visit(node.right,node.key,high)
        assert left==right
        return left+(not node.red)
    visit(root,float('-inf'),float('inf'))
    return True


root=None
for key in range(30):
    root=insert(root,key);validate(root)
root=insert(root,10)
assert inorder(root)==list(range(30)) and contains(root,17) and not contains(root,99)
print("红黑树中序：",inorder(root),"根：",root.key)
