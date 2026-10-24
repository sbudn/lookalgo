"""整数键线性探测映射：墓碑删除、更新与扩容。"""
EMPTY, DELETED = object(), object()
class LinearMap:
    def __init__(self, capacity=8):
        if capacity<2: raise ValueError('capacity must be at least two')
        self.slots=[EMPTY]*capacity
        self.size=self.used=0
    def _locate(self,key):
        if not isinstance(key,int): raise TypeError('integer key required')
        first=None
        for step in range(len(self.slots)):
            i=(key+step)%len(self.slots);entry=self.slots[i]
            if entry is EMPTY: return (first if first is not None else i),False
            if entry is DELETED:
                if first is None:first=i
            elif entry[0]==key:return i,True
        return first,False
    def _rehash(self):
        entries=self.slots;self.slots=[EMPTY]*(len(entries)*2);self.size=self.used=0
        for entry in entries:
            if entry is not EMPTY and entry is not DELETED:self.put(*entry)
    def put(self,key,value):
        i,found=self._locate(key)
        if found:self.slots[i]=(key,value);return
        if i is None or (self.used+1)*10>len(self.slots)*7:
            self._rehash();i,_=self._locate(key)
        if self.slots[i] is EMPTY:self.used+=1
        self.slots[i]=(key,value);self.size+=1
    def get(self,key):
        i,found=self._locate(key)
        if not found:raise KeyError(key)
        return self.slots[i][1]
    def delete(self,key):
        i,found=self._locate(key)
        if not found:return False
        self.slots[i]=DELETED;self.size-=1;return True
if __name__=='__main__':
    m=LinearMap()
    for key in (5,13,21):m.put(key,key*10)
    assert m.delete(13) and m.get(21)==210
    m.put(21,999);assert m.get(21)==999
    m.put(-3,7)
    for i in range(100):m.put(i,i*2)
    assert all(m.get(i)==i*2 for i in range(100)) and m.get(-3)==7
    print('size:',m.size,'capacity:',len(m.slots))
