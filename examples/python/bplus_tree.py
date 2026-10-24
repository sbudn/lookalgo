from bisect import bisect_left, bisect_right


class Node:
    def __init__(self, leaf=True):
        self.leaf=leaf
        self.keys=[];self.values=[];self.children=[]
        self.next=None


class BPlusTree:
    MAX_KEYS=3
    def __init__(self):
        self.root=Node()

    def _leaf(self, key):
        node=self.root
        while not node.leaf:
            node=node.children[bisect_right(node.keys,key)]
        return node

    def get(self, key):
        node=self._leaf(key);i=bisect_left(node.keys,key)
        return node.values[i] if i<len(node.keys) and node.keys[i]==key else None

    def insert(self, key, value):
        def put(node):
            if node.leaf:
                i=bisect_left(node.keys,key)
                if i<len(node.keys) and node.keys[i]==key:
                    node.values[i]=value;return None
                node.keys.insert(i,key);node.values.insert(i,value)
                if len(node.keys)<=self.MAX_KEYS:
                    return None
                mid=len(node.keys)//2;right=Node()
                right.keys,node.keys=node.keys[mid:],node.keys[:mid]
                right.values,node.values=node.values[mid:],node.values[:mid]
                right.next,node.next=node.next,right
                return right.keys[0],right
            i=bisect_right(node.keys,key)
            split=put(node.children[i])
            if split is None:
                return None
            separator,right=split
            node.keys.insert(i,separator);node.children.insert(i+1,right)
            if len(node.keys)<=self.MAX_KEYS:
                return None
            mid=len(node.keys)//2;separator=node.keys[mid];right=Node(False)
            right.keys,node.keys=node.keys[mid+1:],node.keys[:mid]
            right.children,node.children=node.children[mid+1:],node.children[:mid+1]
            return separator,right
        split=put(self.root)
        if split:
            separator,right=split;root=Node(False)
            root.keys=[separator];root.children=[self.root,right];self.root=root

    def range_items(self, low, high):
        if low>high:
            raise ValueError("range must be ordered")
        node=self._leaf(low);i=bisect_left(node.keys,low);out=[]
        while node:
            while i<len(node.keys):
                if node.keys[i]>=high:
                    return out
                out.append((node.keys[i],node.values[i]));i+=1
            node=node.next;i=0
        return out

    def validate(self):
        leaves=[];depths=set()
        def visit(node,depth,root=False):
            assert node.keys==sorted(set(node.keys)) and len(node.keys)<=3
            if node.leaf:
                assert root or len(node.keys)>=2
                assert len(node.values)==len(node.keys)
                leaves.append(node);depths.add(depth)
                return node.keys[0] if node.keys else None
            assert len(node.children)==len(node.keys)+1 and len(node.keys)>=1
            mins=[visit(child,depth+1) for child in node.children]
            assert node.keys==mins[1:]
            return mins[0]
        visit(self.root,0,True)
        assert len(depths)==1
        for i,leaf in enumerate(leaves):
            assert leaf.next is (leaves[i+1] if i+1<len(leaves) else None)
        keys=[k for leaf in leaves for k in leaf.keys]
        assert keys==sorted(set(keys))
        return True


tree=BPlusTree()
for key in [10,20,5,6,12,30,7,17]:
    tree.insert(key,key*10);tree.validate()
assert [k for k,v in tree.range_items(6,21)]==[6,7,10,12,17,20]
assert tree.get(10)==100 and tree.get(99) is None
tree.insert(10,101);assert tree.get(10)==101;tree.validate()
assert tree.range_items(10,10)==[]
print("B+ 范围记录：",tree.range_items(6,21))
