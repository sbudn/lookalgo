from collections import deque

stack = []
queue = deque()
for item in ["A", "B", "C"]:
    stack.append(item)
    queue.append(item)
print(stack.pop())  # C
print(stack.pop())  # B
print(queue.popleft())  # A
print(queue.popleft())  # B
