import heapq

weights = [1, 2, 3]
heap = list(weights)
heapq.heapify(heap)
merge_steps = []
while len(heap) > 1:
    a, b = heapq.heappop(heap), heapq.heappop(heap)
    heapq.heappush(heap, a + b)
    merge_steps.append((a, b, a + b))
print("合并步骤（取出, 取出, 合并）：", merge_steps)
print("根的权值：", heap[0])
