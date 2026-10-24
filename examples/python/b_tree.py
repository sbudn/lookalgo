class Node:
    def __init__(self, leaf=True):
        self.leaf=leaf
        self.keys=[]
        self.children=[]


class BTree:
    def __init__(self, degree=2):
        if degree<2:
            raise ValueError("minimum degree must be at least two")
        self.t=degree
        self.root=Node()

    def contains(self, key):
        node=self.root
        while True:
            i=0
            while i<len(node.keys) and key>node.keys[i]:
                i+=1
            if i<len(node.keys) and key==node.keys[i]:
                return True
            if node.leaf:
                return False
            node=node.children[i]

    def _split(self, parent, index):
        child=parent.children[index]
        right=Node(child.leaf)
        middle=child.keys[self.t-1]
        right.keys=child.keys[self.t:]
        child.keys=child.keys[:self.t-1]
        if not child.leaf:
            right.children=child.children[self.t:]
            child.children=child.children[:self.t]
        parent.keys.insert(index,middle)
        parent.children.insert(index+1,right)

    def insert(self, key):
        if self.contains(key):
            return False
        if len(self.root.keys)==2*self.t-1:
            root=Node(False);root.children=[self.root]
            self._split(root,0);self.root=root
        def descend(node):
            i=0
            while i<len(node.keys) and key>node.keys[i]:
                i+=1
            if node.leaf:
                node.keys.insert(i,key)
            else:
                if len(node.children[i].keys)==2*self.t-1:
                    self._split(node,i)
                    if key>node.keys[i]:
                        i+=1
                descend(node.children[i])
        descend(self.root)
        return True

    def inorder(self):
        def walk(node):
            if node.leaf:
                return list(node.keys)
            out=[]
            for i,key in enumerate(node.keys):
                out.extend(walk(node.children[i]));out.append(key)
            out.extend(walk(node.children[-1]));return out
        return walk(self.root)

    def validate(self):
        depths=set()
        def visit(node,depth,low,high,is_root=False):
            assert len(node.keys)<=2*self.t-1
            assert is_root or len(node.keys)>=self.t-1
            assert node.keys==sorted(set(node.keys))
            assert all(low<k<high for k in node.keys)
            if node.leaf:
                assert not node.children;depths.add(depth)
            else:
                assert len(node.children)==len(node.keys)+1
                bounds=[low]+node.keys+[high]
                for i,child in enumerate(node.children):
                    visit(child,depth+1,bounds[i],bounds[i+1])
        visit(self.root,0,float('-inf'),float('inf'),True)
        assert len(depths)==1
        return True


tree=BTree()
for key in [10,20,5,6,12,30,7,17]:
    tree.insert(key);tree.validate()
assert tree.root.keys==[10,20]
assert tree.inorder()==[5,6,7,10,12,17,20,30]
assert tree.contains(17) and not tree.contains(25) and not tree.insert(17)
print("B 树根：",tree.root.keys,"中序：",tree.inorder())
