graph = {"准备": ["编码"], "编码": ["测试"], "测试": ["发布"], "发布": []}
indegree = {v: 0 for v in graph}
for outs in graph.values():
    for o in outs:
        indegree[o] += 1
order = []
ready = [v for v, d in indegree.items() if d == 0]
while ready:
    node = ready.pop(0)
    order.append(node)
    for nxt in graph[node]:
        indegree[nxt] -= 1
        if indegree[nxt] == 0:
            ready.append(nxt)
print("拓扑序列：", order)
print("是否覆盖全部活动：", len(order) == len(graph))
