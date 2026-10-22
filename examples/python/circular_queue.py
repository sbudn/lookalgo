SIZE = 4
queue = [None] * SIZE
front = rear = 0
count = 0

def enqueue(value):
    global rear, count
    queue[rear] = value
    rear = (rear + 1) % SIZE
    count += 1

def dequeue():
    global front, count
    value = queue[front]
    queue[front] = None
    front = (front + 1) % SIZE
    count -= 1
    return value

for v in (1, 2, 3):
    enqueue(v)
print("出队：", dequeue())
enqueue(4)
enqueue(5)
print("队列内容：", queue, "front =", front, "rear =", rear)
