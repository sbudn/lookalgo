from collections import deque

dq = deque([2, 3])
dq.appendleft(1)
dq.append(4)
print("双向队列：", list(dq))
print("左端出：", dq.popleft())
print("右端出：", dq.pop())
print("剩余：", list(dq))
