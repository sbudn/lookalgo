class Node:
    def __init__(self,value):
        self.value,self.left,self.right,self.height=value,None,None,1

def height(node):
    return node.height if node else 0

def update(node):
    node.height=1+max(height(node.left),height(node.right))
    return node

def balance_factor(node):
    return height(node.left)-height(node.right)

def rotate_right(y):
    x=y.left;y.left=x.right;x.right=y
    update(y);update(x);return x

def rotate_left(x):
    y=x.right;x.right=y.left;y.left=x
    update(x);update(y);return y

def rebalance(node):
    if node is None:return None
    update(node)
    if balance_factor(node)>1:
        if balance_factor(node.left)<0:node.left=rotate_left(node.left)
        return rotate_right(node)
    if balance_factor(node)<-1:
        if balance_factor(node.right)>0:node.right=rotate_right(node.right)
        return rotate_left(node)
    return node

def insert(node,value):
    if node is None:return Node(value)
    if value<node.value:node.left=insert(node.left,value)
    elif value>node.value:node.right=insert(node.right,value)
    else:return node
    return rebalance(node)

def delete(node,value):
    if node is None:return None
    if value<node.value:node.left=delete(node.left,value)
    elif value>node.value:node.right=delete(node.right,value)
    else:
        if node.left is None:return node.right
        if node.right is None:return node.left
        successor=node.right
        while successor.left:successor=successor.left
        node.value=successor.value
        node.right=delete(node.right,successor.value)
    return rebalance(node)

def inorder(node,out):
    if node:inorder(node.left,out);out.append(node.value);inorder(node.right,out)
    return out

def validate(node,low=float('-inf'),high=float('inf')):
    if node is None:return 0
    assert low<node.value<high
    a=validate(node.left,low,node.value);b=validate(node.right,node.value,high)
    assert abs(a-b)<=1 and node.height==1+max(a,b)
    return node.height

root=Node(3);root.left=Node(2);root.left.left=Node(1)
update(root.left);update(root)
print("旋转前根的平衡因子：",balance_factor(root))
root=rotate_right(root)
print("旋转后根：",root.value,"平衡因子：",balance_factor(root))
print("中序仍有序：",inorder(root,[]))
for order in ([3,2,1],[1,2,3],[3,1,2],[1,3,2],list(range(50))):
    tree=None
    for key in order:tree=insert(tree,key);validate(tree)
    for key in order:
        tree=delete(tree,key);validate(tree)
    assert tree is None
print("AVL 四类旋转、完整插入与删除检查通过")
