class Node:
    def __init__(self):
        self.children={}
        self.end=False


class Trie:
    def __init__(self):
        self.root=Node()

    def insert(self, word):
        node=self.root
        for char in word:
            if char not in node.children:
                node.children[char]=Node()
            node=node.children[char]
        node.end=True

    def _walk(self, prefix):
        node=self.root
        for char in prefix:
            node=node.children.get(char)
            if node is None:
                return None
        return node

    def search(self, word):
        node=self._walk(word)
        return node is not None and node.end

    def starts_with(self, prefix):
        return self._walk(prefix) is not None


t=Trie()
for word in ("to","tea","ten","in"):
    t.insert(word)
assert not t.search("te") and t.starts_with("te")
assert t.search("tea") and not t.starts_with("top")
assert t.starts_with("") and not t.search("")
t.insert("");t.insert("tea")
assert t.search("") and t.search("tea")
print("te 是完整词/前缀：",t.search("te"),t.starts_with("te"))
