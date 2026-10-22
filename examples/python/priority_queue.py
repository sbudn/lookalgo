import heapq

tasks = [(2, "整理笔记"), (1, "交作业"), (3, "休息")]
heapq.heapify(tasks)
print("按优先级出队：", [heapq.heappop(tasks)[1] for _ in range(3)])
heapq.heappush(tasks, (0, "灭火"))
print("插入最高优先级后出队：", heapq.heappop(tasks)[1])
