def sift_up(heap, index):
    while index > 0:
        parent = (index - 1) // 2
        if heap[parent] <= heap[index]:
            break
        heap[parent], heap[index] = heap[index], heap[parent]
        index = parent

def sift_down(heap, index):
    size = len(heap)
    while True:
        smallest, left, right = index, 2 * index + 1, 2 * index + 2
        if left < size and heap[left] < heap[smallest]:
            smallest = left
        if right < size and heap[right] < heap[smallest]:
            smallest = right
        if smallest == index:
            break
        heap[index], heap[smallest] = heap[smallest], heap[index]
        index = smallest

heap = []
for value in (5, 1, 4):
    heap.append(value)
    sift_up(heap, len(heap) - 1)
print("依次入堆后：", heap)
root = heap[0]
heap[0] = heap[-1]
heap.pop()
sift_down(heap, 0)
print("取出堆顶", root, "后：", heap)
